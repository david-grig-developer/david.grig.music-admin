import axiosInstance from "../config/axiosInstance";
import type { IMessage, MessagesQuerySortBy } from "../types/message.types";
import type {
  BaseQueryFnParams,
  QueryFnResponse,
} from "../hooks/shared/useBaseDataGrid";
const getMessages = async (query: BaseQueryFnParams<MessagesQuerySortBy>) => {
  const { data } = await axiosInstance.get<QueryFnResponse<IMessage>>(
    "/messages",
    {
      params: query,
    },
  );
  return data;
};

const removeMessage = async (id: string) => {
  const { data } = await axiosInstance.delete<{
    message: string;
  }>(`/messages/${id}`);
  return data;
};
export { getMessages, removeMessage };
