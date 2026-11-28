import axiosInstance from "../config/axiosInstance";
import type { OnUploadProgress } from "../types/shared/uploadProgress.types";
import type { EventsQuerySortBy, IEvent } from "../types/event.types";
import { toFormData } from "../utils/formData";
import type {
  BaseQueryFnParams,
  QueryFnResponse,
} from "../hooks/shared/useBaseDataGrid";
import type { GeoOption } from "../components/event/EventModalForm";
import type { EventFormSchema } from "../validation/event/eventFormSchema";
import { Country, City } from "country-state-city";
const getEvents = async (query: BaseQueryFnParams<EventsQuerySortBy>) => {
  const { data } = await axiosInstance.get<QueryFnResponse<IEvent>>("/events", {
    params: query,
  });
  return data;
};
const addEvent = async ({
  body,
  onUploadProgress,
}: {
  body: EventFormSchema;
  onUploadProgress: OnUploadProgress;
}) => {
  const { participants, ...bodyRest } = body;
  const formData = toFormData(bodyRest);
  if (participants && participants.length > 0) {
    const sanitizedParticipants = participants.map((participant, index) => {
      if (participant.avatar instanceof File) {
        formData.append(`participant_avatars`, participant.avatar);
        return { ...participant, avatarIndex: index, avatar: undefined };
      }
      return participant;
    });
    formData.append("participants", JSON.stringify(sanitizedParticipants));
  }
  const { data: resData } = await axiosInstance.post<IEvent>(
    "/events",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: onUploadProgress,
    },
  );
  return resData;
};
const updateEvent = async ({
  id,
  onUploadProgress,
  body,
}: {
  id: string;
  body: Partial<EventFormSchema>;
  onUploadProgress: OnUploadProgress;
}) => {
  const { participants, ...bodyRest } = body;
  const formData = toFormData(bodyRest);
  if (participants && participants.length > 0) {
    const sanitizedParticipants = participants.map((participant, index) => {
      if (participant.avatar instanceof File) {
        formData.append(`participant_avatars`, participant.avatar);
        return { ...participant, avatarIndex: index, avatar: undefined };
      }
      return participant;
    });
    formData.append("participants", JSON.stringify(sanitizedParticipants));
  }
  const { data: resData } = await axiosInstance.put<IEvent>(
    `/events/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: onUploadProgress,
    },
  );
  return resData;
};
const removeEvent = async (id: string) => {
  const { data } = await axiosInstance.delete<{
    message: string;
  }>(`/events/${id}`);
  return data;
};
const getCountriesSynchronously = (): GeoOption[] => {
  return Country.getAllCountries().map((c) => ({
    label: c.name,
    isoCode: c.isoCode,
  }));
};
const getCitiesSynchronously = (countryIsoCode: string): GeoOption[] => {
  const allCities = City.getCitiesOfCountry(countryIsoCode) || [];
  return allCities.map((cityName) => ({
    label: cityName.name,
  }));
};
export {
  getEvents,
  addEvent,
  updateEvent,
  removeEvent,
  getCountriesSynchronously,
  getCitiesSynchronously,
};
