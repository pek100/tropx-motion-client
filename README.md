# TropX Motion Data Client

A clean, performant React WebSocket client for receiving and displaying real-time motion data from the TropX Motion server.

## Quick Start

```bash
npm install
npm run dev
```

The client will connect to `ws://localhost:8080` and display motion data once the server begins streaming.

## WebSocket Protocol

### Binary Protocol Structure

All messages use a custom binary protocol with the following structure:

**Header (16 bytes)**:
- `version` (1 byte): Protocol version (currently `0x01`)
- `type` (1 byte): Message type identifier
- `payloadLength` (2 bytes, little-endian): Payload size in bytes
- `requestId` (4 bytes, little-endian): Request/response correlation ID
- `timestamp` (8 bytes, little-endian): Float64 timestamp in milliseconds

**Payload**: Variable length, structure depends on message type

### Message Types

| Type | Code | Description |
|------|------|-------------|
| MOTION_DATA | `0x30` | Real-time knee angle measurements |
| DEVICE_STATUS | `0x31` | Device connection status updates |
| BATTERY_UPDATE | `0x32` | Battery level information |
| STATE_UPDATE | `0x40` | Application state changes |
| ERROR | `0x02` | Error messages |

### Motion Data Payload

- `deviceNameLength` (2 bytes): Length of device name string
- `deviceName` (variable): UTF-8 encoded device name
- `leftCurrent` (4 bytes): Float32 current left knee angle
- `rightCurrent` (4 bytes): Float32 current right knee angle

## Architecture

### Components

- **App**: Main component managing layout and data flow
- **StatusBar**: Connection status and message counter
- **KneeCard**: Displays individual knee angle data
- **WaitingState**: Shown when connected but no data received

### Hooks

- **useWebSocketClient**: Manages WebSocket connection with automatic reconnection and requestAnimationFrame throttling for optimal performance (60fps rendering)

### WebSocket Client Library

Located in `src/lib/tropx-ws-client/`:

- **TropxWSClient**: High-level client API with event-based interface
- **WebSocketTransport**: Low-level WebSocket connection management with auto-reconnect
- **BinaryProtocol**: Binary message serialization/deserialization
- **TypedEventEmitter**: Type-safe event handling

### Performance Optimization

Motion data streams at ~100Hz but is throttled to 60fps using `requestAnimationFrame` to prevent excessive React re-renders. Latest data is stored in refs and batched for rendering.

## Configuration

Constants defined in `src/constants.ts`:
- WebSocket URL
- UI colors and sizing
- Angle display precision
