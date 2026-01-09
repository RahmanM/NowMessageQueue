import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['d06abb5d83deb6106061e470ceaad31f'],
    name: 'MessageQueueExchange',
    script: Now.include('./sys_script_include_d06abb5d83deb6106061e470ceaad31f.js'),
    apiName: 'x_293046_message_q.MessageQueueExchange',
    clientCallable: false,
    mobileCallable: false,
    sandboxCallable: false,
    accessibleFrom: 'public',
    active: true,
    protectionPolicy: 'read',
})
