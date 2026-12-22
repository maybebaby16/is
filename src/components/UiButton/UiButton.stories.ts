import type { Meta, StoryObj } from '@storybook/vue3-vite';
import UiButton from './UiButton.vue';

const meta: Meta<typeof UiButton> = {
  title: 'Components/UiButton',
  component: UiButton,
};

export default meta;
type Story = StoryObj<typeof UiButton>;

export const Primary: Story = {
  args: { layout: 'primary', type: 'button' },
};

export const Secondary: Story = {
  args: { layout: 'secondary' },
};

export const Disabled: Story = {
  args: { layout: 'primary', isDisabled: true },
};