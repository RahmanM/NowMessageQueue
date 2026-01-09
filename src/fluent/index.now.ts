// RabbitMQ-style Message Queue System
// Includes all the core tables for a lean message queue implementation

// Import all tables to ensure they're included in the build
import './tables/exchange.now.ts'
import './tables/queue.now.ts' 
import './tables/binding.now.ts'
import './tables/message.now.ts'
import './tables/publish_log.now.ts'