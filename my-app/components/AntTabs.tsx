// app/components/AntTabs.tsx
'use client';

import type { TabsProps } from 'antd';
import { Tabs } from 'antd';

const AntTabs = () => {
  const items: TabsProps['items'] = [
    {
      key: '1',
      label: 'Tab 1',
      children: 'Content of Tab 1',
    },
    {
      key: '2',
      label: 'Tab 2',
      children: 'Content of Tab 2',
    },
    {
      key: '3',
      label: 'Tab 3',
      children: 'Content of Tab 3',
    },
  ];

  return <Tabs defaultActiveKey="1" items={items} />;
};

export default AntTabs;