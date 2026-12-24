import * as studentServices from "./students";
import * as organizationServices from "./organizations";

export const KodingUpServices = {
  ...studentServices,
  ...organizationServices,
};
