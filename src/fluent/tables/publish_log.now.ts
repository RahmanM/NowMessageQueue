import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, DateTimeColumn, ChoiceColumn } from '@servicenow/sdk/core'

// Publish Log Table - Optional logging for publish operations
export const x_293046_message_q_publish_log = Table({
    name: 'x_293046_message_q_publish_log',
    label: 'Publish Log',
    schema: {
        exchange: ReferenceColumn({ 
            label: 'Exchange',
            referenceTable: 'x_293046_message_q_exchange',
            mandatory: true 
        }),
        routing_key: StringColumn({ 
            label: 'Routing Key', 
            maxLength: 255,
            mandatory: true 
        }),
        payload: StringColumn({ 
            label: 'Message Body', 
            maxLength: 4000 
        }),
        status: ChoiceColumn({
            label: 'Status',
            mandatory: true,
            dropdown: 'dropdown_without_none',
            default: 'success',
            choices: {
                success: { label: 'Success', sequence: 0 },
                failed: { label: 'Failed', sequence: 1 }
            }
        }),
        timestamp: DateTimeColumn({ 
            label: 'Published At',
            default: 'javascript:gs.nowDateTime();',
            read_only: true 
        }),
        error_message: StringColumn({ 
            label: 'Error Message', 
            maxLength: 500 
        })
    },
    display: 'routing_key',
    extensible: false
})