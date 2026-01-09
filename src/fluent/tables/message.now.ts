import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    BooleanColumn,
    ReferenceColumn,
    DateTimeColumn,
    IntegerColumn,
} from '@servicenow/sdk/core'

// Message Table - Stores messages in queues
export const x_293046_message_q_message = Table({
    name: 'x_293046_message_q_message',
    label: 'Message',
    schema: {
        queue: ReferenceColumn({
            label: 'Queue',
            referenceTable: 'x_293046_message_q_queue',
            mandatory: true,
            attributes: {
                encode_utf8: false,
            },
        }),
        payload: StringColumn({
            label: 'Message Body',
            maxLength: 4000,
            mandatory: true,
        }),
        content_type: StringColumn({
            label: 'Content Type (MIME)',
            maxLength: 100,
            default: 'application/json',
        }),
        headers: StringColumn({
            label: 'Message Headers',
            maxLength: 2000,
        }),
        routing_key: StringColumn({
            label: 'Routing Key',
            maxLength: 255,
        }),
        timestamp: DateTimeColumn({
            label: 'Published At',
            default: 'javascript: var gdt = new GlideDateTime(); gdt.getDisplayValue();',
            readOnly: true,
        }),
        persistent: BooleanColumn({
            label: 'Persistent',
            default: true,
        }),
        delivery_mode: IntegerColumn({
            label: 'Delivery Mode',
            default: 2,
        }),
    },
    display: 'routing_key',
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
            element: 'queue',
        },
    ],
})
