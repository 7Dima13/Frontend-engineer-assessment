import { useState } from "react";
import { SidebarMenu } from "./SidebarMenu";
import type {  MenuItem } from "./SidebarMenu";
import type { Meta, StoryObj } from "@storybook/react";

export default {
  title: "Components/SidebarMenu",
  component: SidebarMenu,
} as Meta<typeof SidebarMenu>;

type Story = StoryObj<typeof SidebarMenu>;

const sampleItems: MenuItem[] = [
  { id:"1",label: "Home" },
  {
    id: "2", label: "Products", subItems:
      [
        {id: "2-1", label: "Phones" },
        {id: "2-2", label: "Laptops" }
      ]
  },
  { id: "3" ,label: "About" },
  {
    id: "4", label: "Contact", subItems:
      [
        { id: "4.1", label: "Email" },
        { id: "4.2", label: "Phone" }
      ] 
  },
];


const SidebarMenuWrapper: React.FC<{ items: MenuItem[] }> = ({ items }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(!open)}>Toggle Sidebar</button>
      <SidebarMenu items={items} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export const Playground: Story = {
  render: (args) => <SidebarMenuWrapper {...args} />,
  args: {
    items: sampleItems,
  },
};

