import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { Table, Button, Modal, Form, Input, DatePicker, message } from 'antd';
import { GET_ALERTS, CREATE_ALERT, UPDATE_ALERT, DELETE_ALERT, ACKNOWLEDGE_ALERT } from './graphql/alerts';
import moment from 'moment';
import 'antd/dist/reset.css';

// Define types for Alert and the query response
interface Alert {
  id: string; // Unique identifier
  headline: string; // Alert headline
  description: string; // Detailed description of the alert
  category: string; // Category of the alert
  event: string; // Event type (e.g., "Severe Weather")
  alertType: string; // Type of the alert (e.g., "Met Alert" or "Custom Alert")
  onset: string; // Start time of the alert in ISO string format
  expire: string; // Expiry time of the alert in ISO string format
  acknowledged: boolean; // Whether the alert has been acknowledged
}

interface GetAlertsData {
  getAlerts: Alert[];
}

const AlertManager: React.FC = () => {
  const { data, loading, refetch } = useQuery<GetAlertsData>(GET_ALERTS);
  console.log('Data returned by GET_ALERTS:', data); // Typed useQuery hook
  const [createAlert] = useMutation(CREATE_ALERT);
  const [updateAlert] = useMutation(UPDATE_ALERT);
  const [deleteAlert] = useMutation(DELETE_ALERT);
  const [acknowledgeAlert] = useMutation(ACKNOWLEDGE_ALERT);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingAlert, setEditingAlert] = useState<Alert | null>(null); // Typed editingAlert state

  const [form] = Form.useForm();

  const handleCreate = async (values: any) => {
    try {
      const data = {
        ...values,
        onset: values.onset.toISOString(),
        expire: values.expire.toISOString(),
      };
      if (editingAlert) {
        await updateAlert({ variables: { id: editingAlert.id, data } });
        message.success('Alert updated successfully');
      } else {
        await createAlert({ variables: { data } });
        message.success('Alert created successfully');
      }
      refetch();
      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      console.error('Error creating/updating alert:', error);
      message.error('Error creating/updating alert');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteAlert({ variables: { id } });
      message.success('Alert deleted successfully');
      refetch();
    } catch (error) {
      message.error('Error deleting alert');
    }
  };

  const handleAcknowledge = async (id: string) => {
    try {
      await acknowledgeAlert({ variables: { id } });
      message.success('Alert acknowledged');
      refetch();
    } catch (error) {
      message.error('Error acknowledging alert');
    }
  };

  const handleEdit = (record: Alert) => {
    setEditingAlert(record);
    form.setFieldsValue({
      ...record,
      onset: moment(record.onset),
      expire: moment(record.expire),
    });
    setIsModalVisible(true);
  };

  const columns = [
    { title: 'Headline', dataIndex: 'headline', key: 'headline' },
    { title: 'Category', dataIndex: 'category', key: 'category' },
    {
      title: 'Onset',
      dataIndex: 'onset',
      key: 'onset',
      render: (text: string) => moment(text).format('YYYY-MM-DD HH:mm'),
    },
    {
      title: 'Expire',
      dataIndex: 'expire',
      key: 'expire',
      render: (text: string) => moment(text).format('YYYY-MM-DD HH:mm'),
    },
    {
      title: 'Acknowledged',
      dataIndex: 'acknowledged',
      key: 'acknowledged',
      render: (ack: boolean) => (ack ? 'Yes' : 'No'),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: Alert) => (
        <>
          <Button type="link" onClick={() => handleEdit(record)}>
            Edit
          </Button>
          <Button type="link" onClick={() => handleDelete(record.id)} danger>
            Delete
          </Button>
          <Button type="link" onClick={() => handleAcknowledge(record.id)}>
            Acknowledge
          </Button>
        </>
      ),
    },
  ];

  return (
    <div>
      <Button
        type="primary"
        onClick={() => setIsModalVisible(true)}
        style={{ marginBottom: 16 }}
      >
        Create Alert
      </Button>
      <Table
        dataSource={data?.getAlerts || []}
        columns={columns}
        loading={loading}
        rowKey="id"
      />

      <Modal
        title={editingAlert ? 'Edit Alert' : 'Create Alert'}
        visible={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
          setEditingAlert(null);
        }}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleCreate}>
          <Form.Item
            name="headline"
            label="Headline"
            rules={[{ required: true, message: 'Please input the headline!' }]}
          >
            <Input />
          </Form.Item>
         
 

<Form.Item
  name="description"
  label="Description"
  rules={[{ required: true, message: 'Please input the description!' }]}
>
  <Input.TextArea />
</Form.Item>
<Form.Item
  name="category"
  label="Category"
  rules={[{ required: true, message: 'Please input the category!' }]}
>
  <Input />
</Form.Item>
<Form.Item
  name="event"
  label="Event"
  rules={[{ required: true, message: 'Please input the event!' }]}
>
  <Input />
</Form.Item>
<Form.Item
  name="alertType"
  label="Alert Type"
  rules={[{ required: true, message: 'Please input the alert type!' }]}
>
  <Input />
</Form.Item>
<Form.Item
  name="onset"
  label="Onset"
  rules={[{ required: true, message: 'Please select onset date!' }]}
>
  <DatePicker showTime />
</Form.Item>
<Form.Item
  name="expire"
  label="Expire"
  rules={[{ required: true, message: 'Please select expire date!' }]}
>
  <DatePicker showTime />
</Form.Item>

        </Form>
      </Modal>
    </div>
  );
};

export default AlertManager;
