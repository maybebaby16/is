<script setup lang="ts">
export interface IProps {
  modelValue?: string;
  isDisabled?: boolean;
  placeholder?: string;
}

export interface IEmit {
  (event: 'update:modelValue', value: string): void;
}

const props = withDefaults(defineProps<IProps>(), {
  modelValue: '',
  isDisabled: false,
  placeholder: '',
});

const emit = defineEmits<IEmit>();

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value);
}
</script>

<template>
  <input
    class="ui-input"
    :value="props.modelValue"
    :disabled="props.isDisabled"
    :placeholder="props.placeholder"
    :data-disabled="props.isDisabled"
    @input="onInput"
  />
</template>

<style lang="scss" scoped>
@use '../../styles/colors.scss' as *;

.ui-input {
  padding: 8px 12px;
  border: 1px solid var(--is-border);
  border-radius: var(--is-radius);
  font: inherit;
  color: var(--is-text);

  &[data-disabled='true'] {
    background: var(--is-disabled-bg);
    cursor: not-allowed;
  }

  &:focus {
    outline: 2px solid var(--is-focus);
  }
}
</style>