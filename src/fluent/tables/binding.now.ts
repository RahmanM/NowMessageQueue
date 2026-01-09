import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, GenericColumn } from '@servicenow/sdk/core'

// Binding Table - Links Exchanges to Queues with routing rules
export const x_293046_message_q_binding = Table({
    name: 'x_293046_message_q_binding',
    label: 'Binding',
    schema: {
        exchange: ReferenceColumn({
            label: 'Exchange',
            referenceTable: 'x_293046_message_q_exchange',
            mandatory: true,
            attributes: {
                encode_utf8: false,
            },
        }),
        queue: ReferenceColumn({
            label: 'Queue',
            referenceTable: 'x_293046_message_q_queue',
            mandatory: true,
            attributes: {
                encode_utf8: false,
            },
        }),
        routing_key: StringColumn({
            label: 'Routing Key',
            maxLength: 255,
            mandatory: false,
        }),
        binding_key: StringColumn({
            label: 'Binding Key',
            maxLength: 255,
            mandatory: true,
        }),
        arguments: GenericColumn({
            label: 'Binding Arguments',
            maxLength: 1000,
            columnType: 'simple_name_values',
        }),
        description: StringColumn({
            label: 'Description',
            maxLength: 500,
        }),
    },
    display: 'routing_key',
    extensible: false,
    index: [
        {
            name: 'index',
            element: 'exchange',
            unique: false,
        },
        {
            name: 'index2',
            unique: false,
            element: 'queue',
        },
    ],
    actions: ['read', 'update', 'create'],
    allowClientScripts: true,
    allowNewFields: true,
    allowUiActions: true,
    allowWebServiceAccess: true,
})
