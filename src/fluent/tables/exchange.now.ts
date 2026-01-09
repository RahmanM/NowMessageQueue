import '@servicenow/sdk/global'
import { Table, StringColumn, BooleanColumn, ChoiceColumn, ReferenceColumn } from '@servicenow/sdk/core'

// Exchange Table - RabbitMQ Exchange equivalent
export const x_293046_message_q_exchange = Table({
    name: 'x_293046_message_q_exchange',
    label: 'Exchange',
    schema: {
        name: StringColumn({
            label: 'Exchange Name',
            maxLength: 80,
            mandatory: true,
        }),
        type: ChoiceColumn({
            label: 'Exchange Type',
            mandatory: true,
            dropdown: 'dropdown_without_none',
            default: 'direct',
            choices: {
                direct: { label: 'Direct', sequence: 0 },
                topic: { label: 'Topic', sequence: 1 },
                fanout: { label: 'Fanout', sequence: 2 },
                headers: { label: 'Headers', sequence: 3 },
            },
        }),
        durable: BooleanColumn({
            label: 'Durable',
            default: true,
        }),
        auto_delete: BooleanColumn({
            label: 'Auto Delete',
            default: false,
        }),
        internal: BooleanColumn({
            label: 'Internal Only',
            default: false,
        }),
        arguments: StringColumn({
            label: 'AMQP Arguments',
            maxLength: 1000,
        }),
        description: StringColumn({
            label: 'Description',
            maxLength: 500,
        }),
        client: ReferenceColumn({
            attributes: {
                encode_utf8: false,
            },
            label: 'Client',
            mandatory: true,
            referenceTable: 'core_company',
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
            element: 'client',
        },
    ],
})
