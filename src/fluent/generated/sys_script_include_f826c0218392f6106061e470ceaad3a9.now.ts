import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['f826c0218392f6106061e470ceaad3a9'],
    name: 'Queue',
    script: Now.include('./sys_script_include_f826c0218392f6106061e470ceaad3a9.js'),
    apiName: 'x_293046_message_q.Queue',
    clientCallable: false,
    mobileCallable: false,
    sandboxCallable: false,
    active: true,
    protectionPolicy: 'read',
})
