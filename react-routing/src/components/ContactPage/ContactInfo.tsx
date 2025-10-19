import { Card, Typography } from 'antd';
import type { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key } from 'react';

const { Title, Paragraph } = Typography;

const ContactInfo = ({ contactInfo }: { contactInfo: any}) => {
  return (
    <Card title="Get in Touch">
      <div style={{ marginBottom: '24px' }}>
        {contactInfo.map((info: { icon: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; title: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; content: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, index: Key | null | undefined) => (
          <div 
            key={index} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              marginBottom: '16px',
              padding: '12px',
              border: '1px solid #f0f0f0',
              borderRadius: '8px'
            }}
          >
            <div style={{ marginRight: '16px' }}>{info.icon}</div>
            <div>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                {info.title}
              </div>
              <div style={{ color: '#666' }}>{info.content}</div>
            </div>
          </div>
        ))}
      </div>

      <Title level={4}>About This Contact Page</Title>
      <Paragraph>This contact page demonstrates:</Paragraph>
      <ul>
        <li>Ant Design Form components and validation</li>
        <li>Form handling with onFinish callback</li>
        <li>Message notifications using Ant Design's message API</li>
        <li>Responsive layout with Row and Col components</li>
        <li>Icon integration from Ant Design</li>
      </ul>
    </Card>
  );
};

export default ContactInfo;
