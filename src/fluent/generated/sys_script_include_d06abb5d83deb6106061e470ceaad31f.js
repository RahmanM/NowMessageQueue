class MessageQueueExchange {
  /**
   * Creates a new MessageQueueExchange object.
   * Initializes the Exchange Types Enum which can be used to specify the type of exchange.
   * 
   * Example:  
   *  var exchange = new x_293046_message_q.MessageQueueExchange();
   *  exchange.sendMessage({exchange: "acer-direct-exchange", routingKey: "B1", message: "Test 3"});
   *
   */
  constructor() {
    // Make a Enum for all Exchange types
    this.EXCHANGE_TYPES = {
      DIRECT: "direct",
      FANOUT: "fanout",
      TOPIC: "topic",
      HEADERS: "headers",
    };
  }

  /**
   * Sends a message to Message Queue exchange.
   *
   * @param {object} options - An object with the following properties:
   *    exchange: {string} - The name of the exchange.
   *    routingKey: {string} - The routing key for the message.
   *    message: {string} - The message to be sent.
   *    headers: {object} - The headers for the message.
   *
   * @throws {Error} - If the exchange is not found or the exchange type is not supported.
   */
  sendMessage({ exchange, routingKey, message, headers }) {
    // Validate exchange, routingKey and message are not empty/null
    this.validateInput(exchange, message);

    // Validate exchange is valid as in x_293046_message_q_exchange table
    let exchangeInfo = this.getExchangeInfo(exchange);

    exchangeInfo.type = String(exchangeInfo.type).trim();
    if (exchangeInfo.name === "") {
      throw new Error("Exchange not found");
    }

    // if exchange type is direct, then routing key is required
    switch (exchangeInfo.type) {
      case this.EXCHANGE_TYPES.DIRECT:
        this.processDirectExchange(exchangeInfo.id, routingKey, message);
        break;
      case this.EXCHANGE_TYPES.FANOUT:
        this.processFanoutExchange(exchangeInfo.id, message);
        break;
      case this.EXCHANGE_TYPES.TOPIC:
        this.processTopicExchange(exchangeInfo.id, routingKey, message);
        break;
      case this.EXCHANGE_TYPES.HEADERS:
        this.processHeadersExchange(
          exchangeInfo.id,
          routingKey,
          message,
          headers
        );
        break;

      default:
        throw new Error("Exchange type not supported");
    }
  }

  /*************  ✨ Windsurf Command ⭐  *************/
  /**
   * Process a message for a Topic Exchange.
   *
   * For a Topic Exchange, the routing key is used to match the binding key.
   * The binding key is converted to a Regular Expression and the routing key is tested against it.
   * If the routing key matches the binding key, then the message is sent to the associated queue.
   *
   *
   * How It Works
   *   Routing Keys: Messages published to a topic exchange must have a routing key that is a list of words delimited by dots (e.g., stock.usd.nyse, floor_1.bedroom.temperature).
   *   Binding Keys: Queues are bound to the exchange using a binding key which is a pattern that can contain special wildcard characters.
   *   Pattern Matching: The exchange matches the message's routing key against the queues' binding key patterns to decide where to deliver the message.
   *   Wildcard Characters
   *   Topic exchanges support two wildcards in the binding keys:
   *   * (star): Matches exactly one word in the routing key at that specific position.
   *   # (hash): Matches zero or more words at that position.
   * @param {string} exchangeId - The ID of the exchange.
   * @param {string} routingKey - The routing key for the message.
   * @param {string} message - The message to be sent.
   */
  /*******  0c7b8cc7-d27d-4436-9985-326316711811  *******/
  processTopicExchange(exchangeId, routingKey, message) {
    var bindingGr = new GlideRecord("x_293046_message_q_binding");
    bindingGr.addQuery("exchange", exchangeId);
    bindingGr.query();

    while (bindingGr.next()) {
      var bindingKey = bindingGr.getValue("routing_key");

      // Convert RabbitMQ-style topic pattern to a Regular Expression
      var regexStr =
        bindingKey
          .split(".")
          .map(function (part) {
            if (part === "*") return "[^.]+";
            if (part === "#") return ".*";
            return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          })
          .join(".") + "$";

      var regex = new RegExp(regexStr);

      if (regex.test(routingKey)) {
        this.createMessage(
          exchangeId,
          message,
          bindingGr.getValue("queue"),
          bindingKey,
          ""
        );
      }
    }
  }

  /**
   * Process a message for a Headers Exchange.
   *
   * For a Headers Exchange, the exchange matches the message's headers against the queues' binding headers to decide where to deliver the message.
   *
   *
   *  How It Works
   *   Headers exchanges route messages based on message headers rather than routing keys.
   *   Each queue is bound to the exchange with a set of headers that act as a filter.
   *    Messages are delivered to queues if their headers match the binding headers.
   *
   * @param {string} exchangeId - The ID of the exchange.
   * @param {string} message - The message to be sent.
   * @param {string} headers - The headers of the message as a JSON string.
   */
  processHeadersExchange(exchangeId, message, headers) {
    var bindingGr = new GlideRecord("x_293046_message_q_binding");
    bindingGr.addQuery("exchange", exchangeId);
    bindingGr.query();

    while (bindingGr.next()) {
      var bindingHeaders = bindingGr.getValue("arguments");
      var bindingHeadersJson = JSON.parse(bindingHeaders);
      var messageHeadersJson = JSON.parse(headers);

      if (bindingHeadersJson.length === 0) {
        this.createMessage(
          exchangeId,
          message,
          bindingGr.getValue("queue"),
          "",
          headers
        );
      }
    }
  }

  /**
   * Validates the input for the MessageQueueExchange sendMessage function.
   *
   * @throws {Error} - If the exchange or message is null, undefined or empty.
   * @param {string} exchange - The name of the exchange.
   * @param {string} message - The message to be sent.
   */
  validateInput(exchange, message) {
    if (exchange === null || exchange === undefined || exchange === "") {
      throw new Error("Exchange is required");
    }

    if (message === null || message === undefined || message === "") {
      throw new Error("Message is required");
    }
  }

  /**
   * Processes a message for a Direct Exchange.
   *
   * For a Direct Exchange, the exchange routes the message to a single queue based on the message's routing key.
   * The routing key is used to match the message to a queue.
   *
   * @param {string} exchangeId - The ID of the exchange.
   * @param {string} routingKey - The routing key of the message.
   * @param {string} message - The message to be sent.
   *
   * @throws {Error} - If the routing key is not found.
   */
  processDirectExchange(exchangeId, routingKey, message) {
    if (routingKey === null || routingKey === undefined || routingKey === "") {
      throw new Error("Routing key is required");
    }

    // Validate routing key is valid as in x_293046_message_q_binding table
    let queues = this.findQueuesForTheRoutingKey(routingKey, exchangeId);
    if (queues.length === 0) {
      throw new Error("Routing key not found");
    }

    // For each Queue found for the routing key, send message to RabbitMQ exchange
    for (let ctr = 0; ctr < queues.length; ctr++) {
      let queue = queues[ctr];
      this.createMessage(exchangeId, message, queue.id, routingKey, "");
    }
  }

  /**
   * Processes a message for a FanOut Exchange.
   *
   * For a FanOut Exchange, the exchange sends the message to all queues associated with the exchange.
   *
   * @param {string} exchangeId - The ID of the exchange.
   * @param {string} message - The message to be sent.
   *
   * @throws {Error} - If no queues are found for the exchange.
   */
  processFanoutExchange(exchangeId, message) {
    // Find all Qs for this exchange. For FanOut the message is sent to all Qs
    let queues = this.findQueuesForTheExchange(exchangeId);
    if (queues.length === 0) {
      throw new Error("No Queues found for the Exchange.");
    }

    // For each Queue found for the routing key, send message to RabbitMQ exchange
    for (let ctr = 0; ctr < queues.length; ctr++) {
      let queue = queues[ctr];
      this.createMessage(exchangeId, message, queue.id, "", "");
    }
  }

  /**
   * Creates a new message to be sent to the RabbitMQ exchange.
   *
   * @param {string} exchangeId - The ID of the exchange.
   * @param {string} message - The message to be sent.
   * @param {string} queueId - The ID of the queue.
   * @param {string} [routingKey] - The routing key for the message.
   * @param {string} [args] - The arguments for the message.
   *
   * @throws {Error} - If exchangeId, message or queueId are null, undefined or empty.
   */
  createMessage(exchangeId, message, queueId, routingKey, args) {
    // Validate exchangeId, message, queueId
    if (!exchangeId || !message || !queueId) {
      throw new Error("Exchange ID, Message and Queue ID are required");
    }

    let messageGr = new GlideRecord("x_293046_message_q_message");
    messageGr.exchange = exchangeId;
    messageGr.routing_key = routingKey;
    messageGr.payload = message;
    messageGr.queue = queueId;
    messageGr.arguments = args.toString();
    messageGr.insert();
  }

  /**
   * Gets the exchange information for the given exchange name.
   *
   * @param {string} exchange - The name of the exchange.
   * @returns {object} - An object with the name, id and type of the exchange.
   */
  getExchangeInfo(exchangeName) {
    let info = {
      name: "",
      id: "",
      type: "",
    };

    // Validate exchange is valid as in x_293046_message_q_exchange table
    let exchange = new GlideRecord("x_293046_message_q_exchange");
    exchange.addQuery("name", exchangeName);
    exchange.setLimit(1);
    exchange.query();
    while (exchange.next()) {
      info.name = exchange.name;
      info.id = exchange.getUniqueValue();
      info.type = exchange.type;
    }

    return info;
  }

  /**
   * Finds all queues associated with the given exchange.
   *
   * @param {string} exchangeId - The ID of the exchange.
   * @returns {Array} - An array of objects with the name and id of the queues associated with the exchange.
   */
  findQueuesForTheExchange(exchangeId) {
    let queues = [];
    let queue = new GlideRecord("x_293046_message_q_queue");
    queue.addQuery("exchange", exchangeId);
    queue.query();
    while (queue.next()) {
      queues.push({
        name: queue.name,
        id: queue.getUniqueValue(),
      });
    }
    return queues;
  }

  /**
   * Finds all queues associated with the given routing key.
   *
   * @param {string} routingKey - The routing key to find the queues for.
   * @returns {Array} - An array of objects with the name and id of the queues associated with the routing key.
   */
  findQueuesForTheRoutingKey(routingKey, exchangeId) {
    let queues = [];
    let bindingGr = new GlideRecord("x_293046_message_q_binding");
    bindingGr.addQuery("binding_key", routingKey);
    bindingGr.addQuery("exchange", exchangeId);
    bindingGr.query();

    while (bindingGr.next()) {
      queues.push({
        name: bindingGr.queue.name.toString(),
        id: bindingGr.queue.sys_id.toString(),
      });
    }

    return queues;
  }
}
