import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['d484c4e98352f6106061e470ceaad3bd'],
    name: 'Update message count',
    table: 'x_293046_message_q_queue',
    when: 'after',
    action: ['update', 'insert'],
})
