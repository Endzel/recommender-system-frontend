<template>
    <div class="div-select">
        <div class="d-flex field-header">
            <div v-if="label !== null" class="label"><span>{{ label }}</span></div>
        </div>
        <b-form-select v-model="selected" :options="options" value-field="key" text-field="text" class="select">
            <template #first>
                <option disabled value="">Select one</option>
            </template>
        </b-form-select>
    </div>
</template>

<script>

    export default {
        name: 'SelectField',
        emits: ['update:modelValue'],
        props: {
            modelValue: {
                required: false,
                default: ''
            },
            initialValue: {
                required: false,
                default: ''
            },
            label: {
                type: String,
                required: false,
                default: null,
            },
            options: {
                required: false,
            },
        },
        data () {
            return {
                value: this.modelValue,
            }
        },
        computed: {
            selected: {
                get() {
                    // Fall back to the placeholder while the value matches no option
                    return (this.options || []).some(option => option.key === this.value) ? this.value : ''
                },
                set(value) {
                    this.value = value
                    this.$emit('update:modelValue', value)
                },
            },
        },
        watch: {
            modelValue(new_val) {
                this.value = new_val
            },
        },
        created: function() {
            for (let option in this.options) {
                if (this.options[option].text === this.initialValue) {
                    this.value = this.options[option].key
                    break
                }
            }
        },
    }
</script>

<style lang="scss" scoped>
    @use '@/assets/css/global.scss' as *;

    .div-select {
        width: 100%;
        margin-bottom: 10px;
        min-height: 40px;
        .field-header {
            margin-bottom: 10px;
            .label {
                text-align: left;
                font-size: $slarge;
                color: $black;
                font-weight: bold;
            }
        }
        .label {
            text-align: left;
            font-size: $slarge;
            margin-bottom: 5px;
        }
        .select {
            min-height: 35px !important;
            border: 1px solid $grey;
            &:focus, &:active {
                box-shadow: 0 0 3px 2px $grey;
            }
        }
    }

</style>
