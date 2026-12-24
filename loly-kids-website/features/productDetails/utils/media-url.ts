import { APIURL } from '../../../constant/api';

export const mediaUrl = (path: string) => new URL(path, APIURL).toString();