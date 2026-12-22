import { ref } from 'vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import UiInput from './UiInput.vue';

const meta: Meta<typeof UiInput> = {
  title: 'Components/UiInput',
  component: UiInput,
  args: {
    modelValue: '',
    isDisabled: false,
    placeholder: '',
  },
  argTypes: {
    modelValue: { control: 'text' },
    isDisabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof UiInput>;

export const Empty: Story = {
  args: {
    placeholder: 'Введите текст',
  },
};

export const Filled: Story = {
  args: {
    modelValue: 'Иванов Иван',
  },
};

export const Disabled: Story = {
  args: {
    modelValue: 'Заблокированное поле',
    isDisabled: true,
  },
};

export const WithVModel: Story = {
  render: (args) => ({
    components: { UiInput },
    setup() {
      const value = ref(args.modelValue ?? '');
      return { args, value };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px; max-width: 320px;">
        <UiInput v-bind="args" v-model="value" />
        <p>Текущее значение: {{ value }}</p>
      </div>
    `,
  }),
};