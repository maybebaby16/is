<script setup lang="ts">
export interface IProps {
  label: string;
}

const props = defineProps<IProps>();
</script>

<template>
  <label class="ui-field">
    <span class="ui-field__label">{{ props.label }}</span>
    <slot />
  </label>
</template>

<style lang="scss" scoped>
@use '../../styles/colors.scss' as *;

.ui-field {
  display: flex;
  flex-direction: column;
  gap: 6px;

  &__label {
    color: var(--is-text);
    font-size: 14px;
  }
}
</style>