import { ref } from 'vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import UiSelect from './UiSelect.vue';

const meta: Meta<typeof UiSelect> = {
  title: 'Components/UiSelect',
  component: UiSelect,
  args: {
    modelValue: 'Москва',
    isDisabled: false,
    options: ['Москва', 'Санкт-Петербург', 'Владимир', 'Казань'],
  },
  argTypes: {
    modelValue: { control: 'text' },
    isDisabled: { control: 'boolean' },
    options: { control: 'object' },
  },
};

export default meta;
type Story = StoryObj<typeof UiSelect>;

export const Default: Story = {
  args: {
    modelValue: 'Москва',
  },
};

export const WithoutValue: Story = {
  args: {
    modelValue: '',
  },
};

export const Disabled: Story = {
  args: {
    modelValue: 'Москва',
    isDisabled: true,
  },
};

export const WithVModel: Story = {
  render: (args) => ({
    components: { UiSelect },
    setup() {
      const value = ref(args.modelValue ?? '');
      return { args, value };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px; max-width: 320px;">
        <UiSelect v-bind="args" v-model="value" />
        <p>Текущее значение: {{ value }}</p>
      </div>
    `,
  }),
};