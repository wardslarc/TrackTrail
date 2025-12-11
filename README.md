# TrackTrail - Digital Breadcrumb Navigation System

A mobile navigation app for hikers and outdoor enthusiasts who venture into dense forests. TrackTrail creates digital breadcrumb trails, provides offline maps, and offers emergency features to ensure users can safely navigate and return from remote wilderness areas.

## Features

### Core Functionality
- **Live Map View**: Full-screen topographic map showing user location, recorded trail, and saved waypoints
- **Breadcrumb Trail Recorder**: Start/stop trail recording with real-time distance and duration tracking
- **Compass Overlay**: Always-visible directional indicator with bearing degrees
- **Quick Stats Panel**: Collapsible drawer showing elevation, speed, distance traveled, and estimated return time
- **Emergency SOS Button**: High-visibility panic button that triggers alerts and marks last known position
- **Waypoint Markers**: Tappable pins on map for saved locations (water sources, campsites, hazards)

### Design System

**Color Palette:**
- Deep charcoal base: `#1a1f2e`
- Topographic contour lines: `#7a8f7e`
- Active trail glow: `#00e5ff` (electric cyan)
- Emergency elements: `#ff6b35` (safety orange)
- Waypoints: `#ffa500` (amber)

**Typography:**
- JetBrains Mono for numerical data (coordinates, elevation, distance)
- Space Grotesk Bold for UI labels and buttons

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Configure Google Maps API (for Android)
   - Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
   - Update `app.json` with your API key in the `android.config.googleMaps.apiKey` field

3. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

## Usage

### Recording a Trail
1. Tap the cyan floating action button (FAB) to start recording
2. The button morphs into a pulsing red dot with expanding rings
3. GPS coordinates are logged every 10 seconds
4. A glowing cyan line appears on the map showing your path
5. Tap the button again to stop recording

### Creating Waypoints
1. Tap anywhere on the map to open the waypoint modal
2. Enter a name and optional notes
3. Tap "SAVE" to create an amber marker at that location
4. Tap existing waypoints to view their details

### Viewing Stats
1. Swipe up the stats panel from the bottom
2. View distance, duration, elevation, speed, and estimated return time
3. Swipe down to collapse

### Emergency SOS
1. Hold the orange SOS button for 3 seconds
2. Emergency alert is triggered (in production, sends SMS to emergency contacts)
3. Last known position is marked

### Map Controls
- **Compass**: Top-right corner shows current heading and direction
- **Recenter**: Top-left button to recenter map on your location
- **Pinch**: Zoom in/out
- **Two-finger rotate**: Rotate map orientation

## Project Structure

```
├── app/
│   └── index.tsx              # Main app screen
├── components/
│   ├── MapView.tsx            # Map component with trail rendering
│   ├── CompassOverlay.tsx     # Compass indicator
│   ├── RecordingButton.tsx    # FAB for trail recording
│   ├── StatsPanel.tsx         # Stats drawer
│   ├── SOSButton.tsx          # Emergency button
│   └── WaypointModal.tsx      # Waypoint creation modal
├── types/
│   └── trail.ts               # TypeScript interfaces
└── app.json                   # Expo configuration
```

## Permissions

The app requires the following permissions:
- **Location (Always)**: To record trails even when app is in background
- **Location (When In Use)**: To show current position on map

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.
