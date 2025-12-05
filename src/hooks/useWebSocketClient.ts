import { useState, useEffect, useRef } from 'react';
import { TropxWSClient } from '../lib/tropx-ws-client/TropxWSClient';
import { MotionDataMessage } from '../lib/tropx-ws-client/types/messages';
import { CONNECTION } from '../lib/tropx-ws-client/utils/constants';

interface WebSocketState {
  isConnected: boolean;
  connectionStatus: string;
  motionData: MotionDataMessage | null;
  messageCount: number;
  client: TropxWSClient | null;
}

// Hook for WebSocket client management with optimized rendering
export function useWebSocketClient(url: string): WebSocketState {
  const [isConnected, setIsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<string>('Connecting...');
  const [motionData, setMotionData] = useState<MotionDataMessage | null>(null);
  const [messageCount, setMessageCount] = useState(0);
  const clientRef = useRef<TropxWSClient | null>(null);
  const latestMotionDataRef = useRef<MotionDataMessage | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const messageCountRef = useRef(0);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;

    const client = new TropxWSClient({
      reconnectDelay: CONNECTION.DEFAULT_RECONNECT_DELAY,
      maxReconnectAttempts: CONNECTION.MAX_RECONNECT_ATTEMPTS,
    });
    clientRef.current = client;

    /**
     * RAF-based throttling strategy for motion data updates
     *
     * This approach batches rapid incoming motion data events to prevent excessive React re-renders.
     * Rather than updating state on every message, we:
     * 1. Store latest data in a ref (doesn't trigger re-render)
     * 2. Schedule a single state update using requestAnimationFrame
     * 3. Prevent duplicate RAF scheduling by tracking rafIdRef
     *
     * Benefits:
     * - Caps UI updates at ~60fps (browser's animation frame rate)
     * - Ensures updates synchronize with browser's repaint cycle for smooth rendering
     * - Dramatically reduces React reconciliation overhead for high-frequency data streams
     * - Always displays the most recent data while skipping intermediate updates
     */
    const scheduleUpdate = () => {
      if (rafIdRef.current === null && latestMotionDataRef.current) {
        rafIdRef.current = requestAnimationFrame(() => {
          if (isMountedRef.current) {
            setMotionData(latestMotionDataRef.current);
            setMessageCount(messageCountRef.current);
          }
          rafIdRef.current = null;
        });
      }
    };

    const handleConnected = () => {
      if (!isMountedRef.current) return;
      setIsConnected(true);
      setConnectionStatus('Connected');
    };

    const handleDisconnected = () => {
      if (!isMountedRef.current) return;
      setIsConnected(false);
      setConnectionStatus('Disconnected');
    };

    const handleReconnecting = ({ attempt }: { attempt: number; delay: number }) => {
      if (!isMountedRef.current) return;
      setConnectionStatus(`Reconnecting (attempt ${attempt})...`);
    };

    const handleMotionData = (data: MotionDataMessage) => {
      latestMotionDataRef.current = data;
      messageCountRef.current++;
      scheduleUpdate();
    };

    const handleError = (error: Error) => {
      if (!isMountedRef.current) return;
      setConnectionStatus(`Connection error: ${error.message}`);
    };

    client.on('connected', handleConnected);
    client.on('disconnected', handleDisconnected);
    client.on('reconnecting', handleReconnecting);
    client.on('motionData', handleMotionData);
    client.on('error', handleError);

    client.connect(url)
      .then((result) => {
        if (!isMountedRef.current) return;
        if (result.success === false) {
          setConnectionStatus('Connection failed');
        }
      })
      .catch((error) => {
        if (!isMountedRef.current) return;
        setConnectionStatus(`Connection failed: ${error.message}`);
      });

    return () => {
      isMountedRef.current = false;

      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }

      client.off('connected', handleConnected);
      client.off('disconnected', handleDisconnected);
      client.off('reconnecting', handleReconnecting);
      client.off('motionData', handleMotionData);
      client.off('error', handleError);

      client.disconnect();
    };
  }, [url]);

  return { isConnected, connectionStatus, motionData, messageCount, client: clientRef.current };
}
