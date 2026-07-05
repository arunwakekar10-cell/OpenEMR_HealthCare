import * as winston from 'winston';
import * as path from 'path';
import * as fs from 'fs';

// Ensure logs directory exists
const logsDir = path.resolve(process.cwd(), 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const timestampFormat = winston.format.timestamp({
  format: 'YYYY-MM-DD HH:mm:ss.SSS'
});

const customFormat = winston.format.printf(({ level, message, timestamp, scenario }) => {
  const scenarioTag = scenario ? `[${scenario}] ` : '';
  return `${timestamp} ${level.toUpperCase().padEnd(5)} ${scenarioTag}${message}`;
});

export class Logger {
  private logger: winston.Logger;
  private scenarioName: string;

  constructor(scenarioName: string = 'OpenEMR') {
    this.scenarioName = scenarioName;
    
    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        timestampFormat,
        customFormat
      ),
      defaultMeta: { scenario: scenarioName },
      transports: [
        // Console transport with colors
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            timestampFormat,
            customFormat
          )
        }),
        // File transport - all logs
        new winston.transports.File({
          filename: path.join(logsDir, 'automation.log'),
          maxsize: 5242880, // 5MB
          maxFiles: 5
        }),
        // Error file transport
        new winston.transports.File({
          filename: path.join(logsDir, 'error.log'),
          level: 'error',
          maxsize: 5242880,
          maxFiles: 5
        }),
        // Scenario specific log
        new winston.transports.File({
          filename: path.join(logsDir, `scenario-${new Date().toISOString().split('T')[0]}.log`),
          maxsize: 5242880
        })
      ]
    });
  }

  info(message: string) {
    this.logger.info(message, { scenario: this.scenarioName });
  }

  error(message: string) {
    this.logger.error(message, { scenario: this.scenarioName });
  }

  warn(message: string) {
    this.logger.warn(message, { scenario: this.scenarioName });
  }

  debug(message: string) {
    this.logger.debug(message, { scenario: this.scenarioName });
  }

  step(message: string) {
    this.logger.info(`STEP: ${message}`, { scenario: this.scenarioName });
  }

  scenarioStart(name: string, tags?: string) {
    const tagInfo = tags ? ` [${tags}]` : '';
    this.info(`\n${'='.repeat(60)}\n🚀 SCENARIO START: ${name}${tagInfo}\n${'='.repeat(60)}`);
  }

  scenarioEnd(name: string, status: string, durationMs: number) {
    this.info(`\n${'-'.repeat(60)}\n🏁 SCENARIO ${status}: ${name}\n⏱️  Duration: ${durationMs}ms\n${'-'.repeat(60)}\n`);
  }
}

// Default export logger instance
export const defaultLogger = new Logger('Framework');
