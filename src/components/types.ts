// types.ts

namespace core {
  export enum EngineInitOptions {
    DEFAULT = 0,
    DYNAMIC = 1,
    STATIC = 2,
  }

  export enum EngineLogLevel {
    DEBUG = 0,
    INFO = 1,
    WARNING = 2,
    ERROR = 3,
  }
}

// TypeScript types for core engine objects
interface CoreObject {
  id: string;
  type: string;
  properties: { [key: string]: any };
}

// TypeScript types for core engine events
interface CoreEvent {
  id: string;
  type: string;
  data: any;
  timestamp: number;
}

// TypeScript types for core engine jobs
interface CoreJob {
  id: string;
  type: string;
  data: any;
  priority: number;
  status: string;
}

// TypeScript types for core engine modules
interface CoreModule {
  id: string;
  name: string;
  description: string;
  dependencies: string[];
}

// TypeScript types for core engine services
interface CoreService {
  id: string;
  name: string;
  description: string;
  dependencies: string[];
}