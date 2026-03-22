/**
 * @basiraui/serial — Serial Port Communication
 */

export interface SerialPortInfo {
  path: string;
  manufacturer?: string;
  productId?: string;
  vendorId?: string;
}

export interface SerialPortOptions {
  baudRate: number;
  dataBits?: 5 | 6 | 7 | 8;
  stopBits?: 1 | 2;
  parity?: "none" | "even" | "odd";
}

export interface SerialPort {
  /** Write data to the serial port. */
  write(data: string | Uint8Array): Promise<void>;
  /** Read data from the serial port. */
  read(size?: number): Promise<Uint8Array>;
  /** Listen for incoming data. */
  onData(callback: (data: Uint8Array) => void): () => void;
  /** Close the port. */
  close(): Promise<void>;
  readonly isOpen: boolean;
}

/** List available serial ports. */
export function list(): Promise<SerialPortInfo[]>;

/** Open a serial port. */
export function open(path: string, options: SerialPortOptions): Promise<SerialPort>;
