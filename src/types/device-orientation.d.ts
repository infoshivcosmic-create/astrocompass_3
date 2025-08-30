export interface DeviceOrientationEventiOS extends DeviceOrientationEvent {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

interface Window {
  ondeviceorientationabsolute: ((this: Window, ev: DeviceorientationEvent) => any) | null;
}

interface WindowEventMap {
  "deviceorientationabsolute": DeviceOrientationEvent;
}

export {};
