import type { Meta, StoryObj } from '@storybook/vue3-vite';
import UiField from './UiField.vue';
import UiInput from '../UiInput/UiInput.vue';

const meta: Meta<typeof UiField> = {
  title: 'Components/UiField',
  component: UiField,
  args: {
    label: 'Ваше имя',
  },
  argTypes: {
    label: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof UiField>;

export const WithInput: Story = {
  render: (args) => ({
    components: { UiField, UiInput },
    setup() {
      return { args };
    },
    template: `
      <div style="max-width: 320px;">
        <UiField v-bind="args">
          <UiInput placeholder="Введите имя" />
        </UiField>
      </div>
    `,
  }),
};

export const WithoutContent: Story = {
  args: {
    label: 'Поле без содержимого',
  },
  render: (args) => ({
    components: { UiField },
    setup() {
      return { args };
    },
    template: `
      <div style="max-width: 320px;">
        <UiField v-bind="args" />
      </div>
    `,
  }),
};

export const SeveralFields: Story = {
  render: () => ({
    components: { UiField, UiInput },
    setup() {
      const name = ref('');
      const email = ref('');
      return { name, email };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px; max-width: 320px;">
        <UiField label="Ваше имя">
          <UiInput v-model="name" placeholder="Иванов Иван" />
        </UiField>
        <UiField label="Электронная почта">
          <UiInput v-model="email" placeholder="mail@example.com" />
        </UiField>
      </div>
    `,
  }),
};