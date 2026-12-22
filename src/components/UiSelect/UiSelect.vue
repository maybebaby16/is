<script setup lang="ts">
export interface IProps {
  modelValue?: string;
  isDisabled?: boolean;
  options: string[];
}

export interface IEmit {
  (event: 'update:modelValue', value: string): void;
}

const props = withDefaults(defineProps<IProps>(), {
  modelValue: '',
  isDisabled: false,
});

const emit = defineEmits<IEmit>();

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLSelectElement).value);
}
</script>

<template>
  <select
    class="ui-select"
    :value="props.modelValue"
    :disabled="props.isDisabled"
    :data-disabled="props.isDisabled"
    @change="onChange"
  >
    <option v-for="option in props.options" :key="option" :value="option">
      {{ option }}
    </option>
  </select>
</template>