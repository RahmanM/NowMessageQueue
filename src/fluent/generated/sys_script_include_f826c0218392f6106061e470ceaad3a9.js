class Queue {

    getMessageCountForQueue(queueId) {
        // Do a glideaggregate on x_293046_message_q_message
        // where queue = queueId
        // return count
        let messages = new GlideAggregate('x_293046_message_q_message');
        messages.addAggregate('COUNT');
        messages.addQuery('queue', queueId);
        messages.query();
        while (messages.next()) {
            return messages.getAggregate('COUNT') || 0;
        }

        return 0;
    }
}