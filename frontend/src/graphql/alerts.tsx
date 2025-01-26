import { gql } from '@apollo/client';

export const GET_ALERTS = gql`
  query GetAlerts {
    getAlerts {
      id
      headline
      description
      category
      event
      alertType
      onset
      expire
      acknowledged
    }
  }
`;

export const CREATE_ALERT = gql`
  mutation CreateAlert($data: CreateAlertInput!) {
    createAlert(data: $data) {
      id
      headline
      description
      category
      event
      alertType
      onset
      expire
      acknowledged
    }
  }
`;

export const UPDATE_ALERT = gql`
  mutation UpdateAlert($id: ID!, $input: UpdateAlertInput!) {
    updateAlert(id: $id, input: $input) {
      id
      headline
    }
  }
`;

export const DELETE_ALERT = gql`
  mutation DeleteAlert($id: ID!) {
    deleteAlert(id: $id)
  }
`;

export const ACKNOWLEDGE_ALERT = gql`
  mutation AcknowledgeAlert($id: ID!) {
    acknowledgeAlert(id: $id) {
      id
      acknowledged
    }
  }
`;
export {};
