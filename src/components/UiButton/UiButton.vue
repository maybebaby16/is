<script setup lang="ts">
export interface IProps {
  layout?: 'primary' | 'secondary';
  isDisabled?: boolean;
  type?: 'submit' | 'button';
}

const props = withDefaults(defineProps<IProps>(), {
  layout: 'primary',
  isDisabled: false,
  type: 'button',
});
</script>

<template>
  <button
    class="ui-button"
    :type="props.type"
    :disabled="props.isDisabled"
    :data-variant="props.layout"
    :data-disabled="props.isDisabled"
  >
    <slot />
  </button>
</template>

<style lang="scss" scoped>
@use '../../styles/colors.scss' as *;

.ui-button {
  padding: 8px 16px;
  border: none;
  border-radius: var(--is-radius);
  cursor: pointer;
  font: inherit;

  &[data-variant='primary'] {
    background: var(--is-primary);
    color: #fff;

    &:hover { background: var(--is-primary-hover); }
  }

  &[data-variant='secondary'] {
    background: var(--is-secondary-bg);
    color: var(--is-secondary-text);
  }

  &[data-disabled='true'] {
    background: var(--is-disabled-bg);
    color: var(--is-disabled-text);
    cursor: not-allowed;
  }
}
</style>