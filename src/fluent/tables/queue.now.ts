import '@servicenow/sdk/global'
import { Table, StringColumn, BooleanColumn, IntegerColumn, ReferenceColumn } from '@servicenow/sdk/core'

// Queue Table - RabbitMQ Queue equivalent
export const x_293046_message_q_queue = Table({
    name: 'x_293046_message_q_queue',
    label: 'Queue',
    schema: {
        name: StringColumn({
            label: 'Queue Name',
            maxLength: 80,
            mandatory: true,
        }),
        durable: BooleanColumn({
            label: 'Durable',
            default: true,
        }),
        exclusive: BooleanColumn({
            label: 'Exclusive',
            default: false,
        }),
        auto_delete: BooleanColumn({
            label: 'Auto Delete',
            default: false,
        }),
        arguments: StringColumn({
            label: 'Arguments (TTL, max length, etc.)',
            maxLength: 1000,
        }),
        message_count: IntegerColumn({
            label: 'Message Count',
            default: 0,
            readOnly: true,
        }),
        description: StringColumn({
            label: 'Description',
            maxLength: 500,
        }),
        exchange: ReferenceColumn({
            label: 'Exchange',
            mandatory: true,
            referenceTable: 'x_293046_message_q_exchange',
        }),
    },
    display: 'name',
    extensible: false,
    actions: ['read', 'update', 'create'],
    allowClientScripts: true,
    allowNewFields: true,
    allowUiActions: true,
    allowWebServiceAccess: true,
    index: [
        {
            name: 'index',
            unique: false,
            element: 'exchange',
        },
    ],
})
