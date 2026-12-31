<template>
    <b-alert :model-value="duration" :variant="type" @hidden="hide">
        {{ this.message }}
    </b-alert>
</template>

<script>
    export default {
        name: 'AlertElement',
        props: {
            type: {
                type: String,
                required: false,
                default: 'info'
            },
            message: {
                type: String,
                required: true,
            },
        },
        data () {
            return {
                duration: 4000,
            }
        },
        methods: {
            hide() {
                this.$store.dispatch('setAlert', { show: false, })
            },
        },
    }
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="scss" scoped>
    @use '@/assets/css/global.scss' as *;

    .alert {
        font-size: 16;
        font-weight: 1000;
        position: fixed;
        top: 200px;
        left: 35%;
        z-index: 9999;
        width: 30%;
        text-align: center;
        border-radius: 20px;
        &-info {
            background-color: $yellow;
            border-color: $white;
            color: $black;
        }
        &-success {
            background-color: $green;
            border-color: $white;
            color: $white;
        }
        &-error {
            background-color: $red;
            border-color: $white;
            color: $white;
        }
    }

</style>
