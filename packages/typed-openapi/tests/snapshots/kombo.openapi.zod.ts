
  import { z } from "zod";

// <Schemas>
export type GetCheckApiKeyPositiveResponse = z.infer<typeof GetCheckApiKeyPositiveResponse>;
export const GetCheckApiKeyPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ environment_id: z.string(), customer_id: z.string() }) });

export type PostForceSyncPositiveResponse = z.infer<typeof PostForceSyncPositiveResponse>;
export const PostForceSyncPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ already_queued: z.boolean(), sync_id: z.string(), type: z.enum(["FULL", "DELTA"]) }) });

export type PostForceSyncRequestBody = z.infer<typeof PostForceSyncRequestBody>;
export const PostForceSyncRequestBody = /* @__PURE__ */ z.strictObject({ type: z.enum(["FULL", "DELTA"]).default("FULL") }).partial();

export type PostPassthroughToolApiParameterTool = z.infer<typeof PostPassthroughToolApiParameterTool>;
export const PostPassthroughToolApiParameterTool = /* @__PURE__ */ z.string();

export type PostPassthroughToolApiParameterApi = z.infer<typeof PostPassthroughToolApiParameterApi>;
export const PostPassthroughToolApiParameterApi = /* @__PURE__ */ z.string();

export type PostPassthroughToolApiPositiveResponse = z.infer<typeof PostPassthroughToolApiPositiveResponse>;
export const PostPassthroughToolApiPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ url: z.url(), status: z.number().int(), headers: z.record(z.string(), z.union([z.string(), z.array(z.string())]).refine((data) => [z.string().safeParse(data).success, z.array(z.string()).safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" })), data: z.unknown().optional() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostPassthroughToolApiRequestBody = z.infer<typeof PostPassthroughToolApiRequestBody>;
export const PostPassthroughToolApiRequestBody = /* @__PURE__ */ z.strictObject({ method: z.enum(["GET", "POST", "DELETE", "PUT", "PATCH"]), path: z.string(), headers: z.record(z.string(), z.string()).optional(), params: z.record(z.string(), z.string()).optional(), data: z.unknown().optional(), response_as_base64: z.boolean().optional(), multipart_form_data: z.array(z.strictObject({ name: z.string(), value: z.union([z.string(), z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional() })]).refine((data) => [z.string().safeParse(data).success, z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional() }).safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" }) })).optional(), api_options: z.record(z.string(), z.string()).optional() });

export type DeleteIntegrationsIntegrationIdParameterIntegrationId = z.infer<typeof DeleteIntegrationsIntegrationIdParameterIntegrationId>;
export const DeleteIntegrationsIntegrationIdParameterIntegrationId = /* @__PURE__ */ z.string();

export type DeleteIntegrationsIntegrationIdPositiveResponse = z.infer<typeof DeleteIntegrationsIntegrationIdPositiveResponse>;
export const DeleteIntegrationsIntegrationIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()) });

export type DeleteIntegrationsIntegrationIdRequestBody = z.infer<typeof DeleteIntegrationsIntegrationIdRequestBody>;
export const DeleteIntegrationsIntegrationIdRequestBody = /* @__PURE__ */ z.strictObject({  }).partial();

export type GetIntegrationsIntegrationIdParameterIntegrationId = z.infer<typeof GetIntegrationsIntegrationIdParameterIntegrationId>;
export const GetIntegrationsIntegrationIdParameterIntegrationId = /* @__PURE__ */ z.string();

export type GetIntegrationsIntegrationIdPositiveResponse = z.infer<typeof GetIntegrationsIntegrationIdPositiveResponse>;
export const GetIntegrationsIntegrationIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), tool: z.strictObject({ id: z.string(), label: z.string(), internal_label: z.string().nullable(), logo_url: z.url(), icon_url: z.url() }), category: z.enum(["HRIS", "ATS", "ASSESSMENT", "LMS"]), status: z.enum(["ACTIVE", "INVALID", "INACTIVE"]), setup_status: z.enum(["INCOMPLETE", "FINAL_SYNC_PENDING", "COMPLETED"]), end_user: z.strictObject({ organization_name: z.string(), creator_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable(), origin_id: z.string().nullable() }), scope_config: z.strictObject({ id: z.string(), name: z.string().nullable() }), data_expired_at: z.iso.datetime().nullable(), created_at: z.iso.datetime(), beta: z.boolean(), read_models: z.array(z.strictObject({ id: z.string(), label: z.string(), is_available: z.boolean(), coverage_status: z.enum(["SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"]), scope_config_setting: z.enum(["ENABLED", "DISABLED", "OPTIONAL"]), opted_out_by_customer: z.boolean(), fields: z.array(z.strictObject({ id: z.string(), is_available: z.boolean(), coverage_status: z.enum(["SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"]), scope_config_setting: z.enum(["ENABLED", "DISABLED", "OPTIONAL"]), opted_out_by_customer: z.boolean() })) })), write_actions: z.array(z.strictObject({ id: z.string(), label: z.string(), is_available: z.boolean(), coverage_status: z.enum(["SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"]), scope_config_setting: z.enum(["ENABLED", "DISABLED", "OPTIONAL"]), opted_out_by_customer: z.boolean(), fields: z.array(z.strictObject({ id: z.string(), is_available: z.boolean(), coverage_status: z.enum(["SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"]) })) })) }) });

export type PutIntegrationsIntegrationIdEnabledParameterIntegrationId = z.infer<typeof PutIntegrationsIntegrationIdEnabledParameterIntegrationId>;
export const PutIntegrationsIntegrationIdEnabledParameterIntegrationId = /* @__PURE__ */ z.string();

export type PutIntegrationsIntegrationIdEnabledPositiveResponse = z.infer<typeof PutIntegrationsIntegrationIdEnabledPositiveResponse>;
export const PutIntegrationsIntegrationIdEnabledPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()) });

export type PutIntegrationsIntegrationIdEnabledRequestBody = z.infer<typeof PutIntegrationsIntegrationIdEnabledRequestBody>;
export const PutIntegrationsIntegrationIdEnabledRequestBody = /* @__PURE__ */ z.strictObject({ value: z.boolean() });

export type PostIntegrationsIntegrationIdRelinkParameterIntegrationId = z.infer<typeof PostIntegrationsIntegrationIdRelinkParameterIntegrationId>;
export const PostIntegrationsIntegrationIdRelinkParameterIntegrationId = /* @__PURE__ */ z.string();

export type PostIntegrationsIntegrationIdRelinkPositiveResponse = z.infer<typeof PostIntegrationsIntegrationIdRelinkPositiveResponse>;
export const PostIntegrationsIntegrationIdRelinkPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ link: z.url() }) });

export type PostIntegrationsIntegrationIdRelinkRequestBody = z.infer<typeof PostIntegrationsIntegrationIdRelinkRequestBody>;
export const PostIntegrationsIntegrationIdRelinkRequestBody = /* @__PURE__ */ z.strictObject({ language: z.enum(["en", "de", "fr", "it", "es"]).default("en").nullable().default("en"), scope_config_id: z.string().nullable(), link_type: z.enum(["EMBEDDED", "MAGIC_LINK"]).default("EMBEDDED") }).partial();

export type PostIntegrationsIntegrationIdSetupLinkParameterIntegrationId = z.infer<typeof PostIntegrationsIntegrationIdSetupLinkParameterIntegrationId>;
export const PostIntegrationsIntegrationIdSetupLinkParameterIntegrationId = /* @__PURE__ */ z.string();

export type PostIntegrationsIntegrationIdSetupLinkPositiveResponse = z.infer<typeof PostIntegrationsIntegrationIdSetupLinkPositiveResponse>;
export const PostIntegrationsIntegrationIdSetupLinkPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ link: z.url() }) });

export type PostIntegrationsIntegrationIdSetupLinkRequestBody = z.infer<typeof PostIntegrationsIntegrationIdSetupLinkRequestBody>;
export const PostIntegrationsIntegrationIdSetupLinkRequestBody = /* @__PURE__ */ z.strictObject({ language: z.enum(["en", "de", "fr", "it", "es"]).default("en").nullable().default("en"), link_type: z.enum(["EMBEDDED", "MAGIC_LINK"]) });

export type GetIntegrationsIntegrationIdIntegrationFieldsParameterIntegrationId = z.infer<typeof GetIntegrationsIntegrationIdIntegrationFieldsParameterIntegrationId>;
export const GetIntegrationsIntegrationIdIntegrationFieldsParameterIntegrationId = /* @__PURE__ */ z.string();

export type GetIntegrationsIntegrationIdIntegrationFieldsParameterCursor = z.infer<typeof GetIntegrationsIntegrationIdIntegrationFieldsParameterCursor>;
export const GetIntegrationsIntegrationIdIntegrationFieldsParameterCursor = /* @__PURE__ */ z.string();

export type GetIntegrationsIntegrationIdIntegrationFieldsParameterPageSize = z.infer<typeof GetIntegrationsIntegrationIdIntegrationFieldsParameterPageSize>;
export const GetIntegrationsIntegrationIdIntegrationFieldsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(2000).default(100);

export type GetIntegrationsIntegrationIdIntegrationFieldsPositiveResponse = z.infer<typeof GetIntegrationsIntegrationIdIntegrationFieldsPositiveResponse>;
export const GetIntegrationsIntegrationIdIntegrationFieldsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ results: z.array(z.strictObject({ id: z.string(), key: z.string(), model: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), label: z.string().nullable(), is_passthrough_enabled: z.boolean(), is_writable: z.literal(false) })), next_cursor: z.string().nullable(), next: z.string().nullable() }) });

export type PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationId = z.infer<typeof PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationId>;
export const PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationId = /* @__PURE__ */ z.string();

export type PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationFieldId = z.infer<typeof PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationFieldId>;
export const PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationFieldId = /* @__PURE__ */ z.string();

export type PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdPositiveResponse = z.infer<typeof PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdPositiveResponse>;
export const PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), key: z.string(), model: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), label: z.string().nullable(), is_passthrough_enabled: z.boolean(), is_writable: z.literal(false) }) });

export type PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdRequestBody = z.infer<typeof PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdRequestBody>;
export const PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdRequestBody = /* @__PURE__ */ z.strictObject({ enable_passthrough: z.boolean().nullable() });

export type GetIntegrationsIntegrationIdCustomFieldsParameterIntegrationId = z.infer<typeof GetIntegrationsIntegrationIdCustomFieldsParameterIntegrationId>;
export const GetIntegrationsIntegrationIdCustomFieldsParameterIntegrationId = /* @__PURE__ */ z.string();

export type GetIntegrationsIntegrationIdCustomFieldsParameterCursor = z.infer<typeof GetIntegrationsIntegrationIdCustomFieldsParameterCursor>;
export const GetIntegrationsIntegrationIdCustomFieldsParameterCursor = /* @__PURE__ */ z.string();

export type GetIntegrationsIntegrationIdCustomFieldsParameterPageSize = z.infer<typeof GetIntegrationsIntegrationIdCustomFieldsParameterPageSize>;
export const GetIntegrationsIntegrationIdCustomFieldsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetIntegrationsIntegrationIdCustomFieldsPositiveResponse = z.infer<typeof GetIntegrationsIntegrationIdCustomFieldsPositiveResponse>;
export const GetIntegrationsIntegrationIdCustomFieldsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ results: z.array(z.strictObject({ id: z.string(), key: z.string(), integration_field: z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), label: z.string().nullable() }).nullable(), model: z.string(), label: z.string().nullable(), description: z.string().nullable() })), next_cursor: z.string().nullable(), next: z.string().nullable() }) });

export type PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterIntegrationId = z.infer<typeof PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterIntegrationId>;
export const PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterIntegrationId = /* @__PURE__ */ z.string();

export type PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterCustomFieldId = z.infer<typeof PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterCustomFieldId>;
export const PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterCustomFieldId = /* @__PURE__ */ z.string();

export type PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdPositiveResponse = z.infer<typeof PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdPositiveResponse>;
export const PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), key: z.string(), integration_field: z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), label: z.string().nullable() }).nullable(), model: z.string(), label: z.string().nullable(), description: z.string().nullable() }) });

export type PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdRequestBody = z.infer<typeof PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdRequestBody>;
export const PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdRequestBody = /* @__PURE__ */ z.strictObject({ integration_field_id: z.string().nullable() });

export type GetToolsCategoryParameterCategory = z.infer<typeof GetToolsCategoryParameterCategory>;
export const GetToolsCategoryParameterCategory = /* @__PURE__ */ z.enum(["hris", "ats", "assessment", "lms"]);

export type GetToolsCategoryPositiveResponse = z.infer<typeof GetToolsCategoryPositiveResponse>;
export const GetToolsCategoryPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ tools: z.array(z.strictObject({ id: z.string(), label: z.string(), internal_label: z.string().nullable(), assets: z.strictObject({ logo_url: z.string(), icon_url: z.string(), icon_black_url: z.string() }), paid_api_details_markdown: z.string().nullable(), fast_track_details_markdown: z.string().nullable(), partner_only_details_markdown: z.string().nullable(), connection_guide_url: z.string().nullable(), coverage: z.strictObject({ read_models: z.array(z.strictObject({ id: z.string(), label: z.string(), coverage_status: z.enum(["SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"]), fields: z.array(z.strictObject({ id: z.string(), coverage_status: z.enum(["SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"]) })) })), write_actions: z.array(z.strictObject({ id: z.string(), label: z.string(), coverage_status: z.enum(["SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"]), fields: z.array(z.strictObject({ id: z.string(), coverage_status: z.enum(["SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"]) })) })), features: z.array(z.strictObject({ id: z.string(), label: z.string(), coverage_status: z.enum(["SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"]) })) }) })) }) });

export type PostHrisProvisioningGroupsGroupIdDiffParameterGroupId = z.infer<typeof PostHrisProvisioningGroupsGroupIdDiffParameterGroupId>;
export const PostHrisProvisioningGroupsGroupIdDiffParameterGroupId = /* @__PURE__ */ z.string();

export type PostHrisProvisioningGroupsGroupIdDiffPositiveResponse = z.infer<typeof PostHrisProvisioningGroupsGroupIdDiffPositiveResponse>;
export const PostHrisProvisioningGroupsGroupIdDiffPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ users: z.strictObject({ to_provision: z.array(z.strictObject({ email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable(), employee: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), groups: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable() })), avatar: z.string().nullable(), work_location_id: z.string().nullable(), legal_entity_id: z.string().nullable() }).partial() })), to_deprovision: z.array(z.strictObject({ origin_id: z.string(), email: z.email() })), already_provisioned: z.array(z.strictObject({ origin_id: z.string(), email: z.email(), employee: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), groups: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable() })), avatar: z.string().nullable(), work_location_id: z.string().nullable(), legal_entity_id: z.string().nullable() }).partial() })) }) }) });

export type PostHrisProvisioningGroupsGroupIdDiffRequestBody = z.infer<typeof PostHrisProvisioningGroupsGroupIdDiffRequestBody>;
export const PostHrisProvisioningGroupsGroupIdDiffRequestBody = /* @__PURE__ */ z.strictObject({ provisioned_users: z.array(z.strictObject({ origin_id: z.string(), email: z.email() })), options: z.strictObject({ employee_fields: z.array(z.enum(["id", "remote_id", "first_name", "last_name", "groups", "avatar", "work_location_id", "legal_entity_id"])) }) });

export type PostHrisProvisioningGroupsGroupIdSetupLinksParameterGroupId = z.infer<typeof PostHrisProvisioningGroupsGroupIdSetupLinksParameterGroupId>;
export const PostHrisProvisioningGroupsGroupIdSetupLinksParameterGroupId = /* @__PURE__ */ z.string();

export type PostHrisProvisioningGroupsGroupIdSetupLinksPositiveResponse = z.infer<typeof PostHrisProvisioningGroupsGroupIdSetupLinksPositiveResponse>;
export const PostHrisProvisioningGroupsGroupIdSetupLinksPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ url: z.url(), expires_at: z.iso.datetime() }) });

export type PostHrisProvisioningGroupsGroupIdSetupLinksRequestBody = z.infer<typeof PostHrisProvisioningGroupsGroupIdSetupLinksRequestBody>;
export const PostHrisProvisioningGroupsGroupIdSetupLinksRequestBody = /* @__PURE__ */ z.strictObject({ language: z.enum(["en", "de", "fr", "it", "es"]).default("en").nullable().default("en") }).partial();

export type GetHrisEmployeesParameterCursor = z.infer<typeof GetHrisEmployeesParameterCursor>;
export const GetHrisEmployeesParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisEmployeesParameterPageSize = z.infer<typeof GetHrisEmployeesParameterPageSize>;
export const GetHrisEmployeesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisEmployeesParameterUpdatedAfter = z.infer<typeof GetHrisEmployeesParameterUpdatedAfter>;
export const GetHrisEmployeesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisEmployeesParameterIncludeDeleted = z.infer<typeof GetHrisEmployeesParameterIncludeDeleted>;
export const GetHrisEmployeesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisEmployeesParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisEmployeesParameterIgnoreUnsupportedFilters>;
export const GetHrisEmployeesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisEmployeesParameterIds = z.infer<typeof GetHrisEmployeesParameterIds>;
export const GetHrisEmployeesParameterIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeesParameterRemoteIds = z.infer<typeof GetHrisEmployeesParameterRemoteIds>;
export const GetHrisEmployeesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeesParameterEmploymentStatus = z.infer<typeof GetHrisEmployeesParameterEmploymentStatus>;
export const GetHrisEmployeesParameterEmploymentStatus = /* @__PURE__ */ z.enum(["ACTIVE", "PENDING", "INACTIVE", "LEAVE"]);

export type GetHrisEmployeesParameterEmploymentStatuses = z.infer<typeof GetHrisEmployeesParameterEmploymentStatuses>;
export const GetHrisEmployeesParameterEmploymentStatuses = /* @__PURE__ */ z.string();

export type GetHrisEmployeesParameterGroupIds = z.infer<typeof GetHrisEmployeesParameterGroupIds>;
export const GetHrisEmployeesParameterGroupIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeesParameterLegalEntityIds = z.infer<typeof GetHrisEmployeesParameterLegalEntityIds>;
export const GetHrisEmployeesParameterLegalEntityIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeesParameterWorkLocationIds = z.infer<typeof GetHrisEmployeesParameterWorkLocationIds>;
export const GetHrisEmployeesParameterWorkLocationIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeesParameterWorkEmails = z.infer<typeof GetHrisEmployeesParameterWorkEmails>;
export const GetHrisEmployeesParameterWorkEmails = /* @__PURE__ */ z.string();

export type GetHrisEmployeesParameterPersonalEmails = z.infer<typeof GetHrisEmployeesParameterPersonalEmails>;
export const GetHrisEmployeesParameterPersonalEmails = /* @__PURE__ */ z.string();

export type GetHrisEmployeesParameterCustomFields = z.infer<typeof GetHrisEmployeesParameterCustomFields>;
export const GetHrisEmployeesParameterCustomFields = /* @__PURE__ */ z.string();

export type GetHrisEmployeesPositiveResponse = z.infer<typeof GetHrisEmployeesPositiveResponse>;
export const GetHrisEmployeesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), employee_number: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), nationality: z.string().nullable(), display_full_name: z.string().nullable(), job_title: z.string().nullable(), work_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), personal_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), mobile_phone_number: z.string().nullable(), ssn: z.string().nullable(), tax_id: z.string().nullable(), gender: z.union([z.enum(["MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED"]), z.string(), z.null()]).optional(), ethnicity: z.union([z.enum(["WHITE", "ASIAN", "HISPANIC_LATINO", "HAWAIIAN", "NATIVE_AMERICAN", "BLACK_AFRICAN_AMERICAN", "MULTIPLE_ETHNICITIES", "DECLINE_TO_SPECIFY"]), z.string(), z.null()]).optional(), marital_status: z.union([z.enum(["SINGLE", "MARRIED", "DOMESTIC_PARTNERSHIP", "WIDOWED", "DIVORCED", "SEPARATED", "NOT_MARRIED"]), z.string(), z.null()]).optional(), employment_status: z.union([z.enum(["ACTIVE", "PENDING", "INACTIVE", "LEAVE"]), z.string(), z.null()]).optional(), employment_type: z.union([z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"]), z.string(), z.null()]).optional(), weekly_hours: z.number().min(-1.7976931348623157e+308).nullable(), avatar: z.string().nullable(), work_location_id: z.string().nullable(), legal_entity_id: z.string().nullable(), manager_id: z.string().nullable(), home_address: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), bank_accounts: z.array(z.strictObject({ iban: z.string().nullable(), bic: z.string().nullable(), account_number: z.string().nullable(), holder_name: z.string().nullable(), bank_name: z.string().nullable(), domestic_bank_routing: z.strictObject({ number: z.string(), type: z.enum(["GB_SORT_CODE", "DE_BANKLEITZAHL", "US_ABA_ROUTING_TRANSIT_NUMBER", "CA_ROUTING_NUMBER", "AU_BSB_CODE", "FR_RIB"]).nullable() }).nullable() }).partial()).nullable().optional(), date_of_birth: z.iso.datetime().nullable(), start_date: z.iso.datetime().nullable(), termination_date: z.iso.datetime().nullable(), remote_created_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_data: z.record(z.string(), z.unknown()).nullable(), employments: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), employee_id: z.string(), job_title: z.string().nullable(), pay_rate: z.number().min(-1.7976931348623157e+308).nullable(), pay_period: z.union([z.enum(["HOUR", "DAY", "WEEK", "TWO_WEEKS", "HALF_MONTH", "MONTH", "TWO_MONTHS", "QUARTER", "HALF_YEAR", "YEAR"]), z.string(), z.null()]).optional(), pay_frequency: z.union([z.enum(["DAILY", "WEEKLY", "BIWEEKLY", "MONTHLY", "SEMIMONTHLY", "QUARTERLY", "SEMIANNUALLY", "ANNUALLY", "PRO_RATA"]), z.string(), z.null()]).optional(), employment_type: z.union([z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"]), z.string(), z.null()]).optional(), pay_currency: z.string().nullable(), effective_date: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })) })), time_off_balances: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), employee_id: z.string(), type_id: z.string(), balance: z.number().min(-1.7976931348623157e+308).nullable(), balance_unit: z.enum(["HOURS", "DAYS"]).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), used: z.number().min(-1.7976931348623157e+308).nullable(), used_unit: z.enum(["HOURS", "DAYS"]).nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() })), manager: z.strictObject({ first_name: z.string().nullable(), last_name: z.string().nullable(), display_full_name: z.string().nullable(), id: z.string(), employee_number: z.string().nullable(), work_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), remote_id: z.string(), employment_status: z.union([z.enum(["ACTIVE", "PENDING", "INACTIVE", "LEAVE"]), z.string(), z.null()]).optional(), termination_date: z.iso.datetime().nullable() }).nullable(), groups: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), type: z.enum(["DEPARTMENT", "TEAM", "COST_CENTER"]).nullable() })), legal_entity: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), address: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional() }).nullable(), teams: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), type: z.enum(["DEPARTMENT", "TEAM", "COST_CENTER"]).nullable() })), work_location: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), address: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), type: z.string().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() }).nullable() })) }) });

export type PostHrisEmployeesPositiveResponse = z.infer<typeof PostHrisEmployeesPositiveResponse>;
export const PostHrisEmployeesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string(), employee_number: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), nationality: z.string().nullable(), display_full_name: z.string().nullable(), job_title: z.string().nullable(), work_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), personal_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), mobile_phone_number: z.string().nullable(), ssn: z.string().nullable(), tax_id: z.string().nullable(), gender: z.union([z.enum(["MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED"]), z.string(), z.null()]).optional(), ethnicity: z.union([z.enum(["WHITE", "ASIAN", "HISPANIC_LATINO", "HAWAIIAN", "NATIVE_AMERICAN", "BLACK_AFRICAN_AMERICAN", "MULTIPLE_ETHNICITIES", "DECLINE_TO_SPECIFY"]), z.string(), z.null()]).optional(), marital_status: z.union([z.enum(["SINGLE", "MARRIED", "DOMESTIC_PARTNERSHIP", "WIDOWED", "DIVORCED", "SEPARATED", "NOT_MARRIED"]), z.string(), z.null()]).optional(), employment_status: z.union([z.enum(["ACTIVE", "PENDING", "INACTIVE", "LEAVE"]), z.string(), z.null()]).optional(), employment_type: z.union([z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"]), z.string(), z.null()]).optional(), weekly_hours: z.number().min(-1.7976931348623157e+308).nullable(), avatar: z.string().nullable(), work_location_id: z.string().nullable(), legal_entity_id: z.string().nullable(), manager_id: z.string().nullable(), home_address: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), bank_accounts: z.array(z.strictObject({ iban: z.string().nullable(), bic: z.string().nullable(), account_number: z.string().nullable(), holder_name: z.string().nullable(), bank_name: z.string().nullable(), domestic_bank_routing: z.strictObject({ number: z.string(), type: z.enum(["GB_SORT_CODE", "DE_BANKLEITZAHL", "US_ABA_ROUTING_TRANSIT_NUMBER", "CA_ROUTING_NUMBER", "AU_BSB_CODE", "FR_RIB"]).nullable() }).nullable() }).partial()).nullable().optional(), date_of_birth: z.iso.datetime().nullable(), start_date: z.iso.datetime().nullable(), termination_date: z.iso.datetime().nullable(), remote_created_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_data: z.record(z.string(), z.unknown()).nullable() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostHrisEmployeesRequestBody = z.infer<typeof PostHrisEmployeesRequestBody>;
export const PostHrisEmployeesRequestBody = /* @__PURE__ */ z.strictObject({ first_name: z.string(), last_name: z.string(), work_email: z.email().optional(), gender: z.enum(["MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED"]).optional(), job_title: z.string().optional(), home_address: z.strictObject({ street_1: z.string(), street_2: z.string(), city: z.string(), state: z.string(), zip_code: z.string(), country: z.string().regex(new RegExp("^[A-Z]{2}$")) }).partial().optional(), date_of_birth: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), mobile_phone_number: z.string().optional(), home_phone_number: z.string().optional(), nationality: z.string().regex(new RegExp("^[A-Z]{2}$")).optional(), start_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), legal_entity_id: z.string().optional(), location_id: z.string().optional(), remote_fields: z.strictObject({ humaans: z.strictObject({ employee: z.record(z.string(), z.unknown()) }).partial(), hibob: z.strictObject({ employee: z.record(z.string(), z.unknown()) }).partial(), sympa: z.strictObject({ GenericNewHire: z.record(z.string(), z.unknown()) }).partial(), silae: z.strictObject({ siret: z.string(), employee: z.record(z.string(), z.unknown()), employment: z.record(z.string(), z.unknown()) }).partial(), peoplehr: z.strictObject({ job_role_effective_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), department: z.string() }).partial(), zohopeople: z.strictObject({ employee_id: z.string().min(1) }).partial(), workday: z.strictObject({ job_requisition_id: z.string(), position_id: z.string(), ssn: z.string(), bank_account: z.strictObject({ iban: z.string(), bic: z.string(), bank_name: z.string() }) }).partial(), deel: z.strictObject({ candidate_id: z.string(), candidate_link: z.string() }), bamboohr: z.strictObject({ employee: z.record(z.string(), z.unknown()) }).partial(), oracle: z.strictObject({ group_id: z.string(), department_id: z.string() }), adpworkforcenow: z.strictObject({ onboarding_template_code: z.string(), applicant_payroll_profile_group_code: z.string(), manager_position_id: z.string().optional(), home_organization_unit_code: z.string().optional(), personal_email: z.string().optional() }), azuread: z.strictObject({ password: z.string() }), paycor: z.strictObject({ paygroupRemoteId: z.string(), departmentRemoteId: z.string() }), planday: z.strictObject({ department_remote_id: z.string() }), dayforce: z.strictObject({ social_security_number: z.string(), pay_type: z.string(), pay_class: z.string(), pay_group: z.string(), base_rate: z.number().min(-1.7976931348623157e+308), role: z.string(), location: z.string(), department: z.string(), job: z.string(), country: z.string() }) }).partial().optional() });

export interface Schema1 { [key: string]: ({ label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "text", min_length?: (number | null), max_length?: (number | null), reg_exp?: (string | null) } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "number", min?: (number | null), max?: (number | null) } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "date" } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "single_select", options: ({ type: "inline", entries: Array<{ id: string, label: string, unified_value?: string, remote_id: (string | number) }> } | { type: "referenced", link: string }) } | { label: string, required: boolean, description?: (string | null), unified_key?: (string | null), type: "multi_select", min_items?: (number | null), max_items?: (number | null), options: ({ type: "inline", entries: Array<{ id: string, label: string, unified_value?: string, remote_id: (string | number) }> } | { type: "referenced", link: string }) } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "checkbox" } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "object", properties: Schema1 } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "array", item_type: Schema2, min_items?: (number | null), max_items?: (number | null) } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "file", file_restrictions: { accepted_mime_types: Array<string>, max_file_size?: (number | null) } }) }
export const Schema1: z.ZodType<Schema1> = /* @__PURE__ */ z.lazy(() => z.record(z.string(), z.discriminatedUnion("type", [z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("text"), min_length: z.number().min(-1.7976931348623157e+308).nullable().optional(), max_length: z.number().min(-1.7976931348623157e+308).nullable().optional(), reg_exp: z.string().nullable().optional() }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("number"), min: z.number().min(-1.7976931348623157e+308).nullable().optional(), max: z.number().min(-1.7976931348623157e+308).nullable().optional() }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("date") }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("single_select"), options: z.discriminatedUnion("type", [z.strictObject({ type: z.literal("inline"), entries: z.array(z.strictObject({ id: z.string(), label: z.string(), unified_value: z.string().optional(), remote_id: z.union([z.string(), z.number().min(-1.7976931348623157e+308)]).refine((data) => [z.string().safeParse(data).success, z.number().min(-1.7976931348623157e+308).safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" }) })) }), z.strictObject({ type: z.literal("referenced"), link: z.string() })]) }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.string().nullable().optional(), type: z.literal("multi_select"), min_items: z.number().min(-1.7976931348623157e+308).nullable().optional(), max_items: z.number().min(-1.7976931348623157e+308).nullable().optional(), options: z.discriminatedUnion("type", [z.strictObject({ type: z.literal("inline"), entries: z.array(z.strictObject({ id: z.string(), label: z.string(), unified_value: z.string().optional(), remote_id: z.union([z.string(), z.number().min(-1.7976931348623157e+308)]).refine((data) => [z.string().safeParse(data).success, z.number().min(-1.7976931348623157e+308).safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" }) })) }), z.strictObject({ type: z.literal("referenced"), link: z.string() })]) }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("checkbox") }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("object"), properties: Schema1 }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("array"), item_type: z.lazy(() => Schema2), min_items: z.number().min(-1.7976931348623157e+308).nullable().optional(), max_items: z.number().min(-1.7976931348623157e+308).nullable().optional() }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("file"), file_restrictions: z.strictObject({ accepted_mime_types: z.array(z.string()), max_file_size: z.number().min(-1.7976931348623157e+308).nullable().optional() }) })])));

export type Schema2 = ({ label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "text", min_length?: (number | null), max_length?: (number | null), reg_exp?: (string | null) } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "number", min?: (number | null), max?: (number | null) } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "date" } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "single_select", options: ({ type: "inline", entries: Array<{ id: string, label: string, unified_value?: string, remote_id: (string | number) }> } | { type: "referenced", link: string }) } | { label: string, required: boolean, description?: (string | null), unified_key?: (string | null), type: "multi_select", min_items?: (number | null), max_items?: (number | null), options: ({ type: "inline", entries: Array<{ id: string, label: string, unified_value?: string, remote_id: (string | number) }> } | { type: "referenced", link: string }) } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "checkbox" } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "object", properties: Schema1 } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "array", item_type: Schema2, min_items?: (number | null), max_items?: (number | null) } | { label: string, required: boolean, description?: (string | null), unified_key?: (("first_name" | "last_name" | "date_of_birth" | "gender" | "home_address.city" | "home_address.country" | "home_address.state" | "home_address.street_1" | "home_address.street_2" | "home_address.zip_code" | "job_title" | "legal_entity_id" | "location_id" | "mobile_phone_number" | "home_phone_number" | "nationality" | "start_date" | "work_email" | "private_email" | "yearly_salary") | null), type: "file", file_restrictions: { accepted_mime_types: Array<string>, max_file_size?: (number | null) } })
export const Schema2: z.ZodType<Schema2> = /* @__PURE__ */ z.lazy(() => z.discriminatedUnion("type", [z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("text"), min_length: z.number().min(-1.7976931348623157e+308).nullable().optional(), max_length: z.number().min(-1.7976931348623157e+308).nullable().optional(), reg_exp: z.string().nullable().optional() }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("number"), min: z.number().min(-1.7976931348623157e+308).nullable().optional(), max: z.number().min(-1.7976931348623157e+308).nullable().optional() }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("date") }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("single_select"), options: z.discriminatedUnion("type", [z.strictObject({ type: z.literal("inline"), entries: z.array(z.strictObject({ id: z.string(), label: z.string(), unified_value: z.string().optional(), remote_id: z.union([z.string(), z.number().min(-1.7976931348623157e+308)]).refine((data) => [z.string().safeParse(data).success, z.number().min(-1.7976931348623157e+308).safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" }) })) }), z.strictObject({ type: z.literal("referenced"), link: z.string() })]) }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.string().nullable().optional(), type: z.literal("multi_select"), min_items: z.number().min(-1.7976931348623157e+308).nullable().optional(), max_items: z.number().min(-1.7976931348623157e+308).nullable().optional(), options: z.discriminatedUnion("type", [z.strictObject({ type: z.literal("inline"), entries: z.array(z.strictObject({ id: z.string(), label: z.string(), unified_value: z.string().optional(), remote_id: z.union([z.string(), z.number().min(-1.7976931348623157e+308)]).refine((data) => [z.string().safeParse(data).success, z.number().min(-1.7976931348623157e+308).safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" }) })) }), z.strictObject({ type: z.literal("referenced"), link: z.string() })]) }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("checkbox") }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("object"), properties: Schema1 }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("array"), item_type: Schema2, min_items: z.number().min(-1.7976931348623157e+308).nullable().optional(), max_items: z.number().min(-1.7976931348623157e+308).nullable().optional() }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("file"), file_restrictions: z.strictObject({ accepted_mime_types: z.array(z.string()), max_file_size: z.number().min(-1.7976931348623157e+308).nullable().optional() }) })]));

export type GetHrisEmployeesFormPositiveResponse = z.infer<typeof GetHrisEmployeesFormPositiveResponse>;
export const GetHrisEmployeesFormPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ properties: z.record(z.string(), z.discriminatedUnion("type", [z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("text"), min_length: z.number().min(-1.7976931348623157e+308).nullable().optional(), max_length: z.number().min(-1.7976931348623157e+308).nullable().optional(), reg_exp: z.string().nullable().optional() }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("number"), min: z.number().min(-1.7976931348623157e+308).nullable().optional(), max: z.number().min(-1.7976931348623157e+308).nullable().optional() }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("date") }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("single_select"), options: z.discriminatedUnion("type", [z.strictObject({ type: z.literal("inline"), entries: z.array(z.strictObject({ id: z.string(), label: z.string(), unified_value: z.string().optional(), remote_id: z.union([z.string(), z.number().min(-1.7976931348623157e+308)]).refine((data) => [z.string().safeParse(data).success, z.number().min(-1.7976931348623157e+308).safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" }) })) }), z.strictObject({ type: z.literal("referenced"), link: z.string() })]) }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.string().nullable().optional(), type: z.literal("multi_select"), min_items: z.number().min(-1.7976931348623157e+308).nullable().optional(), max_items: z.number().min(-1.7976931348623157e+308).nullable().optional(), options: z.discriminatedUnion("type", [z.strictObject({ type: z.literal("inline"), entries: z.array(z.strictObject({ id: z.string(), label: z.string(), unified_value: z.string().optional(), remote_id: z.union([z.string(), z.number().min(-1.7976931348623157e+308)]).refine((data) => [z.string().safeParse(data).success, z.number().min(-1.7976931348623157e+308).safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" }) })) }), z.strictObject({ type: z.literal("referenced"), link: z.string() })]) }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("checkbox") }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("object"), properties: Schema1 }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("array"), item_type: Schema2, min_items: z.number().min(-1.7976931348623157e+308).nullable().optional(), max_items: z.number().min(-1.7976931348623157e+308).nullable().optional() }), z.strictObject({ label: z.string(), required: z.boolean(), description: z.string().nullable().optional(), unified_key: z.enum(["first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary"]).nullable().optional(), type: z.literal("file"), file_restrictions: z.strictObject({ accepted_mime_types: z.array(z.string()), max_file_size: z.number().min(-1.7976931348623157e+308).nullable().optional() }) })])) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostHrisEmployeesFormPositiveResponse = z.infer<typeof PostHrisEmployeesFormPositiveResponse>;
export const PostHrisEmployeesFormPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string().nullable(), remote_id: z.string().nullable(), prehire: z.strictObject({ remote_id: z.string().nullable() }) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type Schema6 = Array<Schema4>
export const Schema6: z.ZodType<Schema6> = /* @__PURE__ */ z.lazy(() => z.array(z.lazy(() => Schema4)));

export type Schema4 = (string | number | boolean | Schema5 | Schema6)
export const Schema4: z.ZodType<Schema4> = /* @__PURE__ */ z.lazy(() => z.union([z.string(), z.number().min(-1.7976931348623157e+308), z.boolean(), z.lazy(() => Schema5), Schema6]).refine((data) => [z.string().safeParse(data).success, z.number().min(-1.7976931348623157e+308).safeParse(data).success, z.boolean().safeParse(data).success, z.lazy(() => Schema5).safeParse(data).success, Schema6.safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" }));

export interface Schema5 { [key: string]: Schema4 }
export const Schema5: z.ZodType<Schema5> = /* @__PURE__ */ z.lazy(() => z.record(z.string(), Schema4));

export type Schema3 = z.infer<typeof Schema3>;
export const Schema3 = /* @__PURE__ */ z.record(z.string(), Schema4);

export type PostHrisEmployeesFormRequestBody = z.infer<typeof PostHrisEmployeesFormRequestBody>;
export const PostHrisEmployeesFormRequestBody = /* @__PURE__ */ z.strictObject({ properties: Schema3 });

export type PatchHrisEmployeesEmployeeIdParameterEmployeeId = z.infer<typeof PatchHrisEmployeesEmployeeIdParameterEmployeeId>;
export const PatchHrisEmployeesEmployeeIdParameterEmployeeId = /* @__PURE__ */ z.string();

export type PatchHrisEmployeesEmployeeIdPositiveResponse = z.infer<typeof PatchHrisEmployeesEmployeeIdPositiveResponse>;
export const PatchHrisEmployeesEmployeeIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string(), employee_number: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), nationality: z.string().nullable(), display_full_name: z.string().nullable(), job_title: z.string().nullable(), work_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), personal_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), mobile_phone_number: z.string().nullable(), ssn: z.string().nullable(), tax_id: z.string().nullable(), gender: z.union([z.enum(["MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED"]), z.string(), z.null()]).optional(), ethnicity: z.union([z.enum(["WHITE", "ASIAN", "HISPANIC_LATINO", "HAWAIIAN", "NATIVE_AMERICAN", "BLACK_AFRICAN_AMERICAN", "MULTIPLE_ETHNICITIES", "DECLINE_TO_SPECIFY"]), z.string(), z.null()]).optional(), marital_status: z.union([z.enum(["SINGLE", "MARRIED", "DOMESTIC_PARTNERSHIP", "WIDOWED", "DIVORCED", "SEPARATED", "NOT_MARRIED"]), z.string(), z.null()]).optional(), employment_status: z.union([z.enum(["ACTIVE", "PENDING", "INACTIVE", "LEAVE"]), z.string(), z.null()]).optional(), employment_type: z.union([z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"]), z.string(), z.null()]).optional(), weekly_hours: z.number().min(-1.7976931348623157e+308).nullable(), avatar: z.string().nullable(), work_location_id: z.string().nullable(), legal_entity_id: z.string().nullable(), manager_id: z.string().nullable(), home_address: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), bank_accounts: z.array(z.strictObject({ iban: z.string().nullable(), bic: z.string().nullable(), account_number: z.string().nullable(), holder_name: z.string().nullable(), bank_name: z.string().nullable(), domestic_bank_routing: z.strictObject({ number: z.string(), type: z.enum(["GB_SORT_CODE", "DE_BANKLEITZAHL", "US_ABA_ROUTING_TRANSIT_NUMBER", "CA_ROUTING_NUMBER", "AU_BSB_CODE", "FR_RIB"]).nullable() }).nullable() }).partial()).nullable().optional(), date_of_birth: z.iso.datetime().nullable(), start_date: z.iso.datetime().nullable(), termination_date: z.iso.datetime().nullable(), remote_created_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PatchHrisEmployeesEmployeeIdRequestBody = z.infer<typeof PatchHrisEmployeesEmployeeIdRequestBody>;
export const PatchHrisEmployeesEmployeeIdRequestBody = /* @__PURE__ */ z.strictObject({ first_name: z.string().optional(), last_name: z.string().optional(), work_email: z.email(), gender: z.enum(["MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED"]).optional(), job_title: z.string().optional(), home_address: z.strictObject({ street_1: z.string(), street_2: z.string(), city: z.string(), state: z.string(), zip_code: z.string(), country: z.string().regex(new RegExp("^[A-Z]{2}$")) }).partial().optional(), date_of_birth: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), mobile_phone_number: z.string().optional(), home_phone_number: z.string().optional(), nationality: z.string().regex(new RegExp("^[A-Z]{2}$")).optional(), start_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), legal_entity_id: z.string().optional(), location_id: z.string().optional(), remote_fields: z.strictObject({ humaans: z.strictObject({ employee: z.record(z.string(), z.unknown()) }).partial(), hibob: z.strictObject({ employee: z.record(z.string(), z.unknown()) }).partial(), sympa: z.strictObject({ GenericNewHire: z.record(z.string(), z.unknown()) }).partial(), silae: z.strictObject({ siret: z.string(), employee: z.record(z.string(), z.unknown()), employment: z.record(z.string(), z.unknown()) }).partial(), peoplehr: z.strictObject({ job_role_effective_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), department: z.string() }).partial(), zohopeople: z.strictObject({ employee_id: z.string().min(1) }).partial(), workday: z.strictObject({ job_requisition_id: z.string(), position_id: z.string(), ssn: z.string(), bank_account: z.strictObject({ iban: z.string(), bic: z.string(), bank_name: z.string() }) }).partial(), deel: z.strictObject({ candidate_id: z.string(), candidate_link: z.string() }), bamboohr: z.strictObject({ employee: z.record(z.string(), z.unknown()) }).partial(), oracle: z.strictObject({ group_id: z.string(), department_id: z.string() }), adpworkforcenow: z.strictObject({ onboarding_template_code: z.string(), applicant_payroll_profile_group_code: z.string(), manager_position_id: z.string().optional(), home_organization_unit_code: z.string().optional(), personal_email: z.string().optional() }), azuread: z.strictObject({ password: z.string() }), paycor: z.strictObject({ paygroupRemoteId: z.string(), departmentRemoteId: z.string() }), planday: z.strictObject({ department_remote_id: z.string() }), dayforce: z.strictObject({ social_security_number: z.string(), pay_type: z.string(), pay_class: z.string(), pay_group: z.string(), base_rate: z.number().min(-1.7976931348623157e+308), role: z.string(), location: z.string(), department: z.string(), job: z.string(), country: z.string() }) }).partial().optional(), ssn: z.string().optional(), marital_status: z.enum(["SINGLE", "MARRIED", "DOMESTIC_PARTNERSHIP", "WIDOWED", "DIVORCED", "SEPARATED", "NOT_MARRIED"]).optional(), termination_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), tax_id: z.string().optional() });

export type PostHrisEmployeesEmployeeIdDocumentsParameterEmployeeId = z.infer<typeof PostHrisEmployeesEmployeeIdDocumentsParameterEmployeeId>;
export const PostHrisEmployeesEmployeeIdDocumentsParameterEmployeeId = /* @__PURE__ */ z.string();

export type PostHrisEmployeesEmployeeIdDocumentsPositiveResponse = z.infer<typeof PostHrisEmployeesEmployeeIdDocumentsPositiveResponse>;
export const PostHrisEmployeesEmployeeIdDocumentsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostHrisEmployeesEmployeeIdDocumentsRequestBody = z.infer<typeof PostHrisEmployeesEmployeeIdDocumentsRequestBody>;
export const PostHrisEmployeesEmployeeIdDocumentsRequestBody = /* @__PURE__ */ z.strictObject({ category_id: z.string(), document: z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional() }) });

export type GetHrisEmployeeDocumentCategoriesParameterCursor = z.infer<typeof GetHrisEmployeeDocumentCategoriesParameterCursor>;
export const GetHrisEmployeeDocumentCategoriesParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisEmployeeDocumentCategoriesParameterPageSize = z.infer<typeof GetHrisEmployeeDocumentCategoriesParameterPageSize>;
export const GetHrisEmployeeDocumentCategoriesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisEmployeeDocumentCategoriesParameterUpdatedAfter = z.infer<typeof GetHrisEmployeeDocumentCategoriesParameterUpdatedAfter>;
export const GetHrisEmployeeDocumentCategoriesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisEmployeeDocumentCategoriesParameterIncludeDeleted = z.infer<typeof GetHrisEmployeeDocumentCategoriesParameterIncludeDeleted>;
export const GetHrisEmployeeDocumentCategoriesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisEmployeeDocumentCategoriesParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisEmployeeDocumentCategoriesParameterIgnoreUnsupportedFilters>;
export const GetHrisEmployeeDocumentCategoriesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisEmployeeDocumentCategoriesParameterIds = z.infer<typeof GetHrisEmployeeDocumentCategoriesParameterIds>;
export const GetHrisEmployeeDocumentCategoriesParameterIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeeDocumentCategoriesParameterRemoteIds = z.infer<typeof GetHrisEmployeeDocumentCategoriesParameterRemoteIds>;
export const GetHrisEmployeeDocumentCategoriesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeeDocumentCategoriesPositiveResponse = z.infer<typeof GetHrisEmployeeDocumentCategoriesPositiveResponse>;
export const GetHrisEmployeeDocumentCategoriesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable() })) }) });

export type GetHrisTeamsParameterCursor = z.infer<typeof GetHrisTeamsParameterCursor>;
export const GetHrisTeamsParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisTeamsParameterPageSize = z.infer<typeof GetHrisTeamsParameterPageSize>;
export const GetHrisTeamsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisTeamsParameterUpdatedAfter = z.infer<typeof GetHrisTeamsParameterUpdatedAfter>;
export const GetHrisTeamsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisTeamsParameterIncludeDeleted = z.infer<typeof GetHrisTeamsParameterIncludeDeleted>;
export const GetHrisTeamsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisTeamsParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisTeamsParameterIgnoreUnsupportedFilters>;
export const GetHrisTeamsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisTeamsParameterIds = z.infer<typeof GetHrisTeamsParameterIds>;
export const GetHrisTeamsParameterIds = /* @__PURE__ */ z.string();

export type GetHrisTeamsParameterRemoteIds = z.infer<typeof GetHrisTeamsParameterRemoteIds>;
export const GetHrisTeamsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisTeamsPositiveResponse = z.infer<typeof GetHrisTeamsPositiveResponse>;
export const GetHrisTeamsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), type: z.enum(["DEPARTMENT", "TEAM", "COST_CENTER"]).nullable(), parent_id: z.string().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() })) }) });

export type GetHrisGroupsParameterCursor = z.infer<typeof GetHrisGroupsParameterCursor>;
export const GetHrisGroupsParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisGroupsParameterPageSize = z.infer<typeof GetHrisGroupsParameterPageSize>;
export const GetHrisGroupsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisGroupsParameterUpdatedAfter = z.infer<typeof GetHrisGroupsParameterUpdatedAfter>;
export const GetHrisGroupsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisGroupsParameterIncludeDeleted = z.infer<typeof GetHrisGroupsParameterIncludeDeleted>;
export const GetHrisGroupsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisGroupsParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisGroupsParameterIgnoreUnsupportedFilters>;
export const GetHrisGroupsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisGroupsParameterIds = z.infer<typeof GetHrisGroupsParameterIds>;
export const GetHrisGroupsParameterIds = /* @__PURE__ */ z.string();

export type GetHrisGroupsParameterRemoteIds = z.infer<typeof GetHrisGroupsParameterRemoteIds>;
export const GetHrisGroupsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisGroupsParameterTypes = z.infer<typeof GetHrisGroupsParameterTypes>;
export const GetHrisGroupsParameterTypes = /* @__PURE__ */ z.string();

export type GetHrisGroupsParameterNameContains = z.infer<typeof GetHrisGroupsParameterNameContains>;
export const GetHrisGroupsParameterNameContains = /* @__PURE__ */ z.string();

export type GetHrisGroupsPositiveResponse = z.infer<typeof GetHrisGroupsPositiveResponse>;
export const GetHrisGroupsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), type: z.enum(["DEPARTMENT", "TEAM", "COST_CENTER"]).nullable(), parent_id: z.string().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() })) }) });

export type GetHrisEmploymentsParameterCursor = z.infer<typeof GetHrisEmploymentsParameterCursor>;
export const GetHrisEmploymentsParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisEmploymentsParameterPageSize = z.infer<typeof GetHrisEmploymentsParameterPageSize>;
export const GetHrisEmploymentsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisEmploymentsParameterUpdatedAfter = z.infer<typeof GetHrisEmploymentsParameterUpdatedAfter>;
export const GetHrisEmploymentsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisEmploymentsParameterIncludeDeleted = z.infer<typeof GetHrisEmploymentsParameterIncludeDeleted>;
export const GetHrisEmploymentsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisEmploymentsParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisEmploymentsParameterIgnoreUnsupportedFilters>;
export const GetHrisEmploymentsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisEmploymentsParameterIds = z.infer<typeof GetHrisEmploymentsParameterIds>;
export const GetHrisEmploymentsParameterIds = /* @__PURE__ */ z.string();

export type GetHrisEmploymentsParameterRemoteIds = z.infer<typeof GetHrisEmploymentsParameterRemoteIds>;
export const GetHrisEmploymentsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisEmploymentsPositiveResponse = z.infer<typeof GetHrisEmploymentsPositiveResponse>;
export const GetHrisEmploymentsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), employee_id: z.string(), job_title: z.string().nullable(), pay_rate: z.number().min(-1.7976931348623157e+308).nullable(), pay_period: z.union([z.enum(["HOUR", "DAY", "WEEK", "TWO_WEEKS", "HALF_MONTH", "MONTH", "TWO_MONTHS", "QUARTER", "HALF_YEAR", "YEAR"]), z.string(), z.null()]).optional(), pay_frequency: z.union([z.enum(["DAILY", "WEEKLY", "BIWEEKLY", "MONTHLY", "SEMIMONTHLY", "QUARTERLY", "SEMIANNUALLY", "ANNUALLY", "PRO_RATA"]), z.string(), z.null()]).optional(), employment_type: z.union([z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"]), z.string(), z.null()]).optional(), pay_currency: z.string().nullable(), effective_date: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })) })) }) });

export type GetHrisLocationsParameterCursor = z.infer<typeof GetHrisLocationsParameterCursor>;
export const GetHrisLocationsParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisLocationsParameterPageSize = z.infer<typeof GetHrisLocationsParameterPageSize>;
export const GetHrisLocationsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisLocationsParameterUpdatedAfter = z.infer<typeof GetHrisLocationsParameterUpdatedAfter>;
export const GetHrisLocationsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisLocationsParameterIncludeDeleted = z.infer<typeof GetHrisLocationsParameterIncludeDeleted>;
export const GetHrisLocationsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisLocationsParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisLocationsParameterIgnoreUnsupportedFilters>;
export const GetHrisLocationsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisLocationsParameterIds = z.infer<typeof GetHrisLocationsParameterIds>;
export const GetHrisLocationsParameterIds = /* @__PURE__ */ z.string();

export type GetHrisLocationsParameterRemoteIds = z.infer<typeof GetHrisLocationsParameterRemoteIds>;
export const GetHrisLocationsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisLocationsParameterNameContains = z.infer<typeof GetHrisLocationsParameterNameContains>;
export const GetHrisLocationsParameterNameContains = /* @__PURE__ */ z.string();

export type GetHrisLocationsPositiveResponse = z.infer<typeof GetHrisLocationsPositiveResponse>;
export const GetHrisLocationsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), address: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), type: z.string().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() })) }) });

export type GetHrisAbsenceTypesParameterCursor = z.infer<typeof GetHrisAbsenceTypesParameterCursor>;
export const GetHrisAbsenceTypesParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisAbsenceTypesParameterPageSize = z.infer<typeof GetHrisAbsenceTypesParameterPageSize>;
export const GetHrisAbsenceTypesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisAbsenceTypesParameterUpdatedAfter = z.infer<typeof GetHrisAbsenceTypesParameterUpdatedAfter>;
export const GetHrisAbsenceTypesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisAbsenceTypesParameterIncludeDeleted = z.infer<typeof GetHrisAbsenceTypesParameterIncludeDeleted>;
export const GetHrisAbsenceTypesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisAbsenceTypesParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisAbsenceTypesParameterIgnoreUnsupportedFilters>;
export const GetHrisAbsenceTypesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisAbsenceTypesParameterIds = z.infer<typeof GetHrisAbsenceTypesParameterIds>;
export const GetHrisAbsenceTypesParameterIds = /* @__PURE__ */ z.string();

export type GetHrisAbsenceTypesParameterRemoteIds = z.infer<typeof GetHrisAbsenceTypesParameterRemoteIds>;
export const GetHrisAbsenceTypesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisAbsenceTypesPositiveResponse = z.infer<typeof GetHrisAbsenceTypesPositiveResponse>;
export const GetHrisAbsenceTypesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), unit: z.enum(["HOURS", "DAYS"]).nullable(), half_days_supported: z.boolean().nullable(), exact_times_supported: z.boolean().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable() })) }) });

export type GetHrisTimeOffBalancesParameterCursor = z.infer<typeof GetHrisTimeOffBalancesParameterCursor>;
export const GetHrisTimeOffBalancesParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisTimeOffBalancesParameterPageSize = z.infer<typeof GetHrisTimeOffBalancesParameterPageSize>;
export const GetHrisTimeOffBalancesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisTimeOffBalancesParameterUpdatedAfter = z.infer<typeof GetHrisTimeOffBalancesParameterUpdatedAfter>;
export const GetHrisTimeOffBalancesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisTimeOffBalancesParameterIncludeDeleted = z.infer<typeof GetHrisTimeOffBalancesParameterIncludeDeleted>;
export const GetHrisTimeOffBalancesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisTimeOffBalancesParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisTimeOffBalancesParameterIgnoreUnsupportedFilters>;
export const GetHrisTimeOffBalancesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisTimeOffBalancesParameterIds = z.infer<typeof GetHrisTimeOffBalancesParameterIds>;
export const GetHrisTimeOffBalancesParameterIds = /* @__PURE__ */ z.string();

export type GetHrisTimeOffBalancesParameterRemoteIds = z.infer<typeof GetHrisTimeOffBalancesParameterRemoteIds>;
export const GetHrisTimeOffBalancesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisTimeOffBalancesParameterEmployeeId = z.infer<typeof GetHrisTimeOffBalancesParameterEmployeeId>;
export const GetHrisTimeOffBalancesParameterEmployeeId = /* @__PURE__ */ z.string();

export type GetHrisTimeOffBalancesPositiveResponse = z.infer<typeof GetHrisTimeOffBalancesPositiveResponse>;
export const GetHrisTimeOffBalancesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), employee_id: z.string(), type_id: z.string(), balance: z.number().min(-1.7976931348623157e+308).nullable(), balance_unit: z.enum(["HOURS", "DAYS"]).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), used: z.number().min(-1.7976931348623157e+308).nullable(), used_unit: z.enum(["HOURS", "DAYS"]).nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), type: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), unit: z.enum(["HOURS", "DAYS"]).nullable(), half_days_supported: z.boolean().nullable(), exact_times_supported: z.boolean().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable() }) })) }) });

export type GetHrisAbsencesParameterCursor = z.infer<typeof GetHrisAbsencesParameterCursor>;
export const GetHrisAbsencesParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisAbsencesParameterPageSize = z.infer<typeof GetHrisAbsencesParameterPageSize>;
export const GetHrisAbsencesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisAbsencesParameterUpdatedAfter = z.infer<typeof GetHrisAbsencesParameterUpdatedAfter>;
export const GetHrisAbsencesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisAbsencesParameterIncludeDeleted = z.infer<typeof GetHrisAbsencesParameterIncludeDeleted>;
export const GetHrisAbsencesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisAbsencesParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisAbsencesParameterIgnoreUnsupportedFilters>;
export const GetHrisAbsencesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisAbsencesParameterIds = z.infer<typeof GetHrisAbsencesParameterIds>;
export const GetHrisAbsencesParameterIds = /* @__PURE__ */ z.string();

export type GetHrisAbsencesParameterRemoteIds = z.infer<typeof GetHrisAbsencesParameterRemoteIds>;
export const GetHrisAbsencesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisAbsencesParameterDateFrom = z.infer<typeof GetHrisAbsencesParameterDateFrom>;
export const GetHrisAbsencesParameterDateFrom = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisAbsencesParameterDateUntil = z.infer<typeof GetHrisAbsencesParameterDateUntil>;
export const GetHrisAbsencesParameterDateUntil = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisAbsencesParameterTypeIds = z.infer<typeof GetHrisAbsencesParameterTypeIds>;
export const GetHrisAbsencesParameterTypeIds = /* @__PURE__ */ z.string();

export type GetHrisAbsencesParameterEmployeeId = z.infer<typeof GetHrisAbsencesParameterEmployeeId>;
export const GetHrisAbsencesParameterEmployeeId = /* @__PURE__ */ z.string();

export type GetHrisAbsencesParameterTimeFrom = z.infer<typeof GetHrisAbsencesParameterTimeFrom>;
export const GetHrisAbsencesParameterTimeFrom = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisAbsencesParameterTimeUntil = z.infer<typeof GetHrisAbsencesParameterTimeUntil>;
export const GetHrisAbsencesParameterTimeUntil = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisAbsencesPositiveResponse = z.infer<typeof GetHrisAbsencesPositiveResponse>;
export const GetHrisAbsencesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), employee_id: z.string(), approver_id: z.string().nullable(), start_date: z.null(), end_date: z.null(), start_half_day: z.boolean().nullable(), end_half_day: z.boolean().nullable(), start_time: z.null(), end_time: z.null(), amount: z.number().min(-1.7976931348623157e+308).nullable(), unit: z.enum(["HOURS", "DAYS"]).nullable(), status: z.union([z.enum(["REQUESTED", "APPROVED", "DECLINED", "CANCELLED", "DELETED"]), z.string(), z.null()]).optional(), employee_note: z.string().nullable(), type_id: z.string().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), type: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), unit: z.enum(["HOURS", "DAYS"]).nullable(), half_days_supported: z.boolean().nullable(), exact_times_supported: z.boolean().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable() }).nullable() })) }) });

export type PostHrisAbsencesPositiveResponse = z.infer<typeof PostHrisAbsencesPositiveResponse>;
export const PostHrisAbsencesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), employee_id: z.string(), approver_id: z.string().nullable(), start_date: z.null(), end_date: z.null(), start_half_day: z.boolean().nullable(), end_half_day: z.boolean().nullable(), start_time: z.null(), end_time: z.null(), amount: z.number().min(-1.7976931348623157e+308).nullable(), unit: z.enum(["HOURS", "DAYS"]).nullable(), status: z.union([z.enum(["REQUESTED", "APPROVED", "DECLINED", "CANCELLED", "DELETED"]), z.string(), z.null()]).optional(), employee_note: z.string().nullable(), type_id: z.string().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostHrisAbsencesRequestBody = z.infer<typeof PostHrisAbsencesRequestBody>;
export const PostHrisAbsencesRequestBody = /* @__PURE__ */ z.strictObject({ employee_id: z.string(), absence_type_id: z.string(), status: z.enum(["REQUESTED", "APPROVED"]).default("REQUESTED"), start_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), end_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), start_half_day: z.boolean().default(false), end_half_day: z.boolean().default(false), amount: z.number().min(0).optional(), unit: z.enum(["HOURS", "DAYS"]).optional(), employee_note: z.string().nullable(), start_time: z.string().regex(new RegExp("^(?:2[0-3]|[01]?\\d):[0-5]?\\d(:[0-5]?\\d)?$")).optional(), end_time: z.string().regex(new RegExp("^(?:2[0-3]|[01]?\\d):[0-5]?\\d(:[0-5]?\\d)?$")).optional(), remote_fields: z.strictObject({ a3innuvanomina: z.strictObject({ benefit_type_id: z.enum(["Delegated Payment", "No Right to Benefit", "Direct payment"]) }).partial(), adpworkforcenow: z.strictObject({ employment_id: z.string(), paid_leave: z.boolean() }).partial() }).partial().optional() });

export type DeleteHrisAbsencesAbsenceIdParameterAbsenceId = z.infer<typeof DeleteHrisAbsencesAbsenceIdParameterAbsenceId>;
export const DeleteHrisAbsencesAbsenceIdParameterAbsenceId = /* @__PURE__ */ z.string();

export type DeleteHrisAbsencesAbsenceIdPositiveResponse = z.infer<typeof DeleteHrisAbsencesAbsenceIdPositiveResponse>;
export const DeleteHrisAbsencesAbsenceIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), employee_id: z.string(), approver_id: z.string().nullable(), start_date: z.null(), end_date: z.null(), start_half_day: z.boolean().nullable(), end_half_day: z.boolean().nullable(), start_time: z.null(), end_time: z.null(), amount: z.number().min(-1.7976931348623157e+308).nullable(), unit: z.enum(["HOURS", "DAYS"]).nullable(), status: z.union([z.enum(["REQUESTED", "APPROVED", "DECLINED", "CANCELLED", "DELETED"]), z.string(), z.null()]).optional(), employee_note: z.string().nullable(), type_id: z.string().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type DeleteHrisAbsencesAbsenceIdRequestBody = z.infer<typeof DeleteHrisAbsencesAbsenceIdRequestBody>;
export const DeleteHrisAbsencesAbsenceIdRequestBody = /* @__PURE__ */ z.strictObject({ remote_fields: z.strictObject({ adpworkforcenow: z.strictObject({ employment_id: z.string() }).partial() }).partial() }).partial();

export type GetHrisLegalEntitiesParameterCursor = z.infer<typeof GetHrisLegalEntitiesParameterCursor>;
export const GetHrisLegalEntitiesParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisLegalEntitiesParameterPageSize = z.infer<typeof GetHrisLegalEntitiesParameterPageSize>;
export const GetHrisLegalEntitiesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisLegalEntitiesParameterUpdatedAfter = z.infer<typeof GetHrisLegalEntitiesParameterUpdatedAfter>;
export const GetHrisLegalEntitiesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisLegalEntitiesParameterIncludeDeleted = z.infer<typeof GetHrisLegalEntitiesParameterIncludeDeleted>;
export const GetHrisLegalEntitiesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisLegalEntitiesParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisLegalEntitiesParameterIgnoreUnsupportedFilters>;
export const GetHrisLegalEntitiesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisLegalEntitiesParameterIds = z.infer<typeof GetHrisLegalEntitiesParameterIds>;
export const GetHrisLegalEntitiesParameterIds = /* @__PURE__ */ z.string();

export type GetHrisLegalEntitiesParameterRemoteIds = z.infer<typeof GetHrisLegalEntitiesParameterRemoteIds>;
export const GetHrisLegalEntitiesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisLegalEntitiesParameterNameContains = z.infer<typeof GetHrisLegalEntitiesParameterNameContains>;
export const GetHrisLegalEntitiesParameterNameContains = /* @__PURE__ */ z.string();

export type GetHrisLegalEntitiesPositiveResponse = z.infer<typeof GetHrisLegalEntitiesPositiveResponse>;
export const GetHrisLegalEntitiesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), address: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() })) }) });

export type GetHrisTimesheetsParameterCursor = z.infer<typeof GetHrisTimesheetsParameterCursor>;
export const GetHrisTimesheetsParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisTimesheetsParameterPageSize = z.infer<typeof GetHrisTimesheetsParameterPageSize>;
export const GetHrisTimesheetsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisTimesheetsParameterUpdatedAfter = z.infer<typeof GetHrisTimesheetsParameterUpdatedAfter>;
export const GetHrisTimesheetsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisTimesheetsParameterIncludeDeleted = z.infer<typeof GetHrisTimesheetsParameterIncludeDeleted>;
export const GetHrisTimesheetsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisTimesheetsParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisTimesheetsParameterIgnoreUnsupportedFilters>;
export const GetHrisTimesheetsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisTimesheetsParameterIds = z.infer<typeof GetHrisTimesheetsParameterIds>;
export const GetHrisTimesheetsParameterIds = /* @__PURE__ */ z.string();

export type GetHrisTimesheetsParameterRemoteIds = z.infer<typeof GetHrisTimesheetsParameterRemoteIds>;
export const GetHrisTimesheetsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisTimesheetsParameterEmployeeId = z.infer<typeof GetHrisTimesheetsParameterEmployeeId>;
export const GetHrisTimesheetsParameterEmployeeId = /* @__PURE__ */ z.string();

export type GetHrisTimesheetsParameterStartedBefore = z.infer<typeof GetHrisTimesheetsParameterStartedBefore>;
export const GetHrisTimesheetsParameterStartedBefore = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisTimesheetsParameterStartedAfter = z.infer<typeof GetHrisTimesheetsParameterStartedAfter>;
export const GetHrisTimesheetsParameterStartedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisTimesheetsParameterEndedBefore = z.infer<typeof GetHrisTimesheetsParameterEndedBefore>;
export const GetHrisTimesheetsParameterEndedBefore = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisTimesheetsParameterEndedAfter = z.infer<typeof GetHrisTimesheetsParameterEndedAfter>;
export const GetHrisTimesheetsParameterEndedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisTimesheetsPositiveResponse = z.infer<typeof GetHrisTimesheetsPositiveResponse>;
export const GetHrisTimesheetsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), employee_id: z.string(), started_at: z.iso.datetime().nullable(), ended_at: z.iso.datetime().nullable(), timezone: z.string().regex(new RegExp("^[+-](?:0\\d|1[0-4]):[0-5]\\d$")).nullable(), payable_hours: z.number().min(-1.7976931348623157e+308).nullable(), unpaid_break_minutes: z.number().min(-1.7976931348623157e+308).nullable(), breaks: z.array(z.strictObject({ ended_at: z.union([z.iso.datetime(), z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$"))]), paid: z.boolean(), started_at: z.union([z.iso.datetime(), z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$"))]) })).nullable().optional(), approval_status: z.string().nullable(), approved_at: z.iso.datetime().nullable(), comment: z.string().nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() })) }) });

export type GetHrisPerformanceReviewCyclesParameterCursor = z.infer<typeof GetHrisPerformanceReviewCyclesParameterCursor>;
export const GetHrisPerformanceReviewCyclesParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisPerformanceReviewCyclesParameterPageSize = z.infer<typeof GetHrisPerformanceReviewCyclesParameterPageSize>;
export const GetHrisPerformanceReviewCyclesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisPerformanceReviewCyclesParameterUpdatedAfter = z.infer<typeof GetHrisPerformanceReviewCyclesParameterUpdatedAfter>;
export const GetHrisPerformanceReviewCyclesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisPerformanceReviewCyclesParameterIncludeDeleted = z.infer<typeof GetHrisPerformanceReviewCyclesParameterIncludeDeleted>;
export const GetHrisPerformanceReviewCyclesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisPerformanceReviewCyclesParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisPerformanceReviewCyclesParameterIgnoreUnsupportedFilters>;
export const GetHrisPerformanceReviewCyclesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisPerformanceReviewCyclesParameterIds = z.infer<typeof GetHrisPerformanceReviewCyclesParameterIds>;
export const GetHrisPerformanceReviewCyclesParameterIds = /* @__PURE__ */ z.string();

export type GetHrisPerformanceReviewCyclesParameterRemoteIds = z.infer<typeof GetHrisPerformanceReviewCyclesParameterRemoteIds>;
export const GetHrisPerformanceReviewCyclesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisPerformanceReviewCyclesPositiveResponse = z.infer<typeof GetHrisPerformanceReviewCyclesPositiveResponse>;
export const GetHrisPerformanceReviewCyclesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), review_period_start_date: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() })) }) });

export type GetHrisPerformanceReviewsParameterCursor = z.infer<typeof GetHrisPerformanceReviewsParameterCursor>;
export const GetHrisPerformanceReviewsParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisPerformanceReviewsParameterPageSize = z.infer<typeof GetHrisPerformanceReviewsParameterPageSize>;
export const GetHrisPerformanceReviewsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisPerformanceReviewsParameterUpdatedAfter = z.infer<typeof GetHrisPerformanceReviewsParameterUpdatedAfter>;
export const GetHrisPerformanceReviewsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisPerformanceReviewsParameterIncludeDeleted = z.infer<typeof GetHrisPerformanceReviewsParameterIncludeDeleted>;
export const GetHrisPerformanceReviewsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisPerformanceReviewsParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisPerformanceReviewsParameterIgnoreUnsupportedFilters>;
export const GetHrisPerformanceReviewsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisPerformanceReviewsParameterIds = z.infer<typeof GetHrisPerformanceReviewsParameterIds>;
export const GetHrisPerformanceReviewsParameterIds = /* @__PURE__ */ z.string();

export type GetHrisPerformanceReviewsParameterRemoteIds = z.infer<typeof GetHrisPerformanceReviewsParameterRemoteIds>;
export const GetHrisPerformanceReviewsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisPerformanceReviewsParameterTypes = z.infer<typeof GetHrisPerformanceReviewsParameterTypes>;
export const GetHrisPerformanceReviewsParameterTypes = /* @__PURE__ */ z.string();

export type GetHrisPerformanceReviewsParameterReviewCycleIds = z.infer<typeof GetHrisPerformanceReviewsParameterReviewCycleIds>;
export const GetHrisPerformanceReviewsParameterReviewCycleIds = /* @__PURE__ */ z.string();

export type GetHrisPerformanceReviewsParameterRevieweeIds = z.infer<typeof GetHrisPerformanceReviewsParameterRevieweeIds>;
export const GetHrisPerformanceReviewsParameterRevieweeIds = /* @__PURE__ */ z.string();

export type GetHrisPerformanceReviewsPositiveResponse = z.infer<typeof GetHrisPerformanceReviewsPositiveResponse>;
export const GetHrisPerformanceReviewsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), type: z.enum(["MANAGER", "DIRECT_REPORT", "PEER", "SELF"]).nullable(), summary_comment: z.string().nullable(), summary_rating: z.union([z.discriminatedUnion("type", [z.strictObject({ type: z.literal("NUMERIC"), min: z.number().min(-1.7976931348623157e+308).nullable(), max: z.number().min(-1.7976931348623157e+308).nullable(), value: z.number().min(-1.7976931348623157e+308).nullable() }), z.strictObject({ type: z.literal("SINGLE_SELECT"), ordered_options: z.array(z.string()).nullable(), value: z.string().nullable() })]), z.null()]).optional(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), reviewee: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), display_full_name: z.string().nullable(), work_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), remote_deleted_at: z.iso.datetime().nullable() }), reviewer: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), display_full_name: z.string().nullable(), work_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), remote_deleted_at: z.iso.datetime().nullable() }).nullable(), review_cycle: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), review_period_start_date: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() }).nullable() })) }) });

export type GetHrisSkillsParameterIds = z.infer<typeof GetHrisSkillsParameterIds>;
export const GetHrisSkillsParameterIds = /* @__PURE__ */ z.string();

export type GetHrisSkillsParameterRemoteIds = z.infer<typeof GetHrisSkillsParameterRemoteIds>;
export const GetHrisSkillsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisSkillsParameterNameContains = z.infer<typeof GetHrisSkillsParameterNameContains>;
export const GetHrisSkillsParameterNameContains = /* @__PURE__ */ z.string();

export type GetHrisSkillsPositiveResponse = z.infer<typeof GetHrisSkillsPositiveResponse>;
export const GetHrisSkillsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string(), description: z.string().nullable(), ordered_levels: z.array(z.string()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() })) }) });

export type PostHrisSkillsPositiveResponse = z.infer<typeof PostHrisSkillsPositiveResponse>;
export const PostHrisSkillsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string(), description: z.string().nullable(), ordered_levels: z.array(z.string()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() }) });

export type PostHrisSkillsRequestBody = z.infer<typeof PostHrisSkillsRequestBody>;
export const PostHrisSkillsRequestBody = /* @__PURE__ */ z.strictObject({ name: z.string(), levels: z.array(z.string()).optional() });

export type PatchHrisSkillsSkillIdParameterSkillId = z.infer<typeof PatchHrisSkillsSkillIdParameterSkillId>;
export const PatchHrisSkillsSkillIdParameterSkillId = /* @__PURE__ */ z.string();

export type PatchHrisSkillsSkillIdPositiveResponse = z.infer<typeof PatchHrisSkillsSkillIdPositiveResponse>;
export const PatchHrisSkillsSkillIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string(), description: z.string().nullable(), ordered_levels: z.array(z.string()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() }) });

export type PatchHrisSkillsSkillIdRequestBody = z.infer<typeof PatchHrisSkillsSkillIdRequestBody>;
export const PatchHrisSkillsSkillIdRequestBody = /* @__PURE__ */ z.strictObject({ name: z.string(), levels: z.array(z.string()) }).partial();

export type DeleteHrisSkillsSkillIdParameterSkillId = z.infer<typeof DeleteHrisSkillsSkillIdParameterSkillId>;
export const DeleteHrisSkillsSkillIdParameterSkillId = /* @__PURE__ */ z.string();

export type DeleteHrisSkillsSkillIdPositiveResponse = z.infer<typeof DeleteHrisSkillsSkillIdPositiveResponse>;
export const DeleteHrisSkillsSkillIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string(), description: z.string().nullable(), ordered_levels: z.array(z.string()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() }) });

export type DeleteHrisSkillsSkillIdRequestBody = z.infer<typeof DeleteHrisSkillsSkillIdRequestBody>;
export const DeleteHrisSkillsSkillIdRequestBody = /* @__PURE__ */ z.strictObject({  }).partial();

export type GetHrisEmployeeSkillAssignmentsParameterIds = z.infer<typeof GetHrisEmployeeSkillAssignmentsParameterIds>;
export const GetHrisEmployeeSkillAssignmentsParameterIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeeSkillAssignmentsParameterRemoteIds = z.infer<typeof GetHrisEmployeeSkillAssignmentsParameterRemoteIds>;
export const GetHrisEmployeeSkillAssignmentsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeeSkillAssignmentsParameterEmployeeIds = z.infer<typeof GetHrisEmployeeSkillAssignmentsParameterEmployeeIds>;
export const GetHrisEmployeeSkillAssignmentsParameterEmployeeIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeeSkillAssignmentsParameterSkillIds = z.infer<typeof GetHrisEmployeeSkillAssignmentsParameterSkillIds>;
export const GetHrisEmployeeSkillAssignmentsParameterSkillIds = /* @__PURE__ */ z.string();

export type GetHrisEmployeeSkillAssignmentsPositiveResponse = z.infer<typeof GetHrisEmployeeSkillAssignmentsPositiveResponse>;
export const GetHrisEmployeeSkillAssignmentsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), employee_id: z.string(), skill_id: z.string(), current_level: z.string().nullable() })) }) });

export type PostHrisEmployeeSkillAssignmentsPositiveResponse = z.infer<typeof PostHrisEmployeeSkillAssignmentsPositiveResponse>;
export const PostHrisEmployeeSkillAssignmentsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), employee_id: z.string(), skill_id: z.string(), current_level: z.string().nullable() }) });

export type PostHrisEmployeeSkillAssignmentsRequestBody = z.infer<typeof PostHrisEmployeeSkillAssignmentsRequestBody>;
export const PostHrisEmployeeSkillAssignmentsRequestBody = /* @__PURE__ */ z.strictObject({ employee_id: z.string(), skill_id: z.string(), current_level: z.string().optional() });

export type PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId = z.infer<typeof PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId>;
export const PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId = /* @__PURE__ */ z.string();

export type PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse = z.infer<typeof PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse>;
export const PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), employee_id: z.string(), skill_id: z.string(), current_level: z.string().nullable() }) });

export type PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody = z.infer<typeof PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody>;
export const PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody = /* @__PURE__ */ z.strictObject({ current_level: z.string().nullable() });

export type DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId = z.infer<typeof DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId>;
export const DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId = /* @__PURE__ */ z.string();

export type DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse = z.infer<typeof DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse>;
export const DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), employee_id: z.string(), skill_id: z.string(), current_level: z.string().nullable() }) });

export type DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody = z.infer<typeof DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody>;
export const DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody = /* @__PURE__ */ z.strictObject({  }).partial();

export type GetHrisStaffingEntitiesParameterCursor = z.infer<typeof GetHrisStaffingEntitiesParameterCursor>;
export const GetHrisStaffingEntitiesParameterCursor = /* @__PURE__ */ z.string();

export type GetHrisStaffingEntitiesParameterPageSize = z.infer<typeof GetHrisStaffingEntitiesParameterPageSize>;
export const GetHrisStaffingEntitiesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetHrisStaffingEntitiesParameterUpdatedAfter = z.infer<typeof GetHrisStaffingEntitiesParameterUpdatedAfter>;
export const GetHrisStaffingEntitiesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetHrisStaffingEntitiesParameterIncludeDeleted = z.infer<typeof GetHrisStaffingEntitiesParameterIncludeDeleted>;
export const GetHrisStaffingEntitiesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisStaffingEntitiesParameterIgnoreUnsupportedFilters = z.infer<typeof GetHrisStaffingEntitiesParameterIgnoreUnsupportedFilters>;
export const GetHrisStaffingEntitiesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetHrisStaffingEntitiesParameterIds = z.infer<typeof GetHrisStaffingEntitiesParameterIds>;
export const GetHrisStaffingEntitiesParameterIds = /* @__PURE__ */ z.string();

export type GetHrisStaffingEntitiesParameterRemoteIds = z.infer<typeof GetHrisStaffingEntitiesParameterRemoteIds>;
export const GetHrisStaffingEntitiesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetHrisStaffingEntitiesParameterModelTypes = z.infer<typeof GetHrisStaffingEntitiesParameterModelTypes>;
export const GetHrisStaffingEntitiesParameterModelTypes = /* @__PURE__ */ z.string();

export type GetHrisStaffingEntitiesParameterStatuses = z.infer<typeof GetHrisStaffingEntitiesParameterStatuses>;
export const GetHrisStaffingEntitiesParameterStatuses = /* @__PURE__ */ z.string();

export type GetHrisStaffingEntitiesPositiveResponse = z.infer<typeof GetHrisStaffingEntitiesPositiveResponse>;
export const GetHrisStaffingEntitiesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), model_type: z.enum(["JOB", "POSITION", "REQUISITION"]).nullable(), description: z.string().nullable(), status: z.enum(["OPEN_LIMITED", "OPEN_UNLIMITED", "PENDING", "FROZEN", "FILLED", "CLOSED"]).nullable(), employment_types: z.array(z.strictObject({ remote_label: z.string(), unified_type: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"]).nullable() })).nullable().optional(), number_of_openings: z.number().min(-1.7976931348623157e+308).nullable(), parent_id: z.string().nullable(), remote_url: z.url().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_data: z.record(z.string(), z.unknown()).nullable(), locations: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), type: z.string().nullable() })), legal_entities: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable() })), groups: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), type: z.enum(["DEPARTMENT", "TEAM", "COST_CENTER"]).nullable() })) })) }) });

export type GetAtsApplicationsParameterCursor = z.infer<typeof GetAtsApplicationsParameterCursor>;
export const GetAtsApplicationsParameterCursor = /* @__PURE__ */ z.string();

export type GetAtsApplicationsParameterPageSize = z.infer<typeof GetAtsApplicationsParameterPageSize>;
export const GetAtsApplicationsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAtsApplicationsParameterUpdatedAfter = z.infer<typeof GetAtsApplicationsParameterUpdatedAfter>;
export const GetAtsApplicationsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsApplicationsParameterIncludeDeleted = z.infer<typeof GetAtsApplicationsParameterIncludeDeleted>;
export const GetAtsApplicationsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsApplicationsParameterIgnoreUnsupportedFilters = z.infer<typeof GetAtsApplicationsParameterIgnoreUnsupportedFilters>;
export const GetAtsApplicationsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsApplicationsParameterIds = z.infer<typeof GetAtsApplicationsParameterIds>;
export const GetAtsApplicationsParameterIds = /* @__PURE__ */ z.string();

export type GetAtsApplicationsParameterRemoteIds = z.infer<typeof GetAtsApplicationsParameterRemoteIds>;
export const GetAtsApplicationsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsApplicationsParameterOutcome = z.infer<typeof GetAtsApplicationsParameterOutcome>;
export const GetAtsApplicationsParameterOutcome = /* @__PURE__ */ z.enum(["PENDING", "HIRED", "DECLINED"]);

export type GetAtsApplicationsParameterOutcomes = z.infer<typeof GetAtsApplicationsParameterOutcomes>;
export const GetAtsApplicationsParameterOutcomes = /* @__PURE__ */ z.string();

export type GetAtsApplicationsParameterJobIds = z.infer<typeof GetAtsApplicationsParameterJobIds>;
export const GetAtsApplicationsParameterJobIds = /* @__PURE__ */ z.string();

export type GetAtsApplicationsParameterJobRemoteIds = z.infer<typeof GetAtsApplicationsParameterJobRemoteIds>;
export const GetAtsApplicationsParameterJobRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsApplicationsParameterCurrentStageIds = z.infer<typeof GetAtsApplicationsParameterCurrentStageIds>;
export const GetAtsApplicationsParameterCurrentStageIds = /* @__PURE__ */ z.string();

export type GetAtsApplicationsParameterRemoteCreatedAfter = z.infer<typeof GetAtsApplicationsParameterRemoteCreatedAfter>;
export const GetAtsApplicationsParameterRemoteCreatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsApplicationsPositiveResponse = z.infer<typeof GetAtsApplicationsPositiveResponse>;
export const GetAtsApplicationsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), outcome: z.enum(["PENDING", "HIRED", "DECLINED"]).nullable(), rejection_reason_name: z.string().nullable(), rejected_at: z.iso.datetime().nullable(), current_stage_id: z.string().nullable(), job_id: z.string().nullable(), candidate_id: z.string().nullable(), screening_question_answers: z.array(z.union([z.strictObject({ answer: z.strictObject({ content: z.string().nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("TEXT") }) }), z.strictObject({ answer: z.strictObject({ choice: z.string().nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("SINGLE_SELECT") }) }), z.strictObject({ answer: z.strictObject({ choices: z.array(z.string()).default([]) }).partial(), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("MULTI_SELECT") }) }), z.strictObject({ answer: z.strictObject({ checked: z.boolean().nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("BOOLEAN") }) }), z.strictObject({ answer: z.strictObject({ number: z.number().min(-1.7976931348623157e+308).nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("NUMBER") }) }), z.strictObject({ answer: z.strictObject({ date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("DATE") }) }), z.strictObject({ answer: z.strictObject({ raw: z.null() }).partial(), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("UNKNOWN") }) })])).default([]).nullable().default([]), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_url: z.url().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), candidate: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), email_addresses: z.array(z.strictObject({ email_address: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), type: z.string().nullable() })).default([]).nullable().default([]), phone_numbers: z.array(z.strictObject({ phone_number: z.string(), type: z.string().nullable().optional() })).default([]).nullable().default([]), social_media: z.array(z.strictObject({ link: z.string().nullable(), type: z.string().nullable(), username: z.string().nullable() }).partial()).default([]).nullable().default([]), source: z.string().nullable(), remote_url: z.url().nullable(), tags: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable() })) }).nullable(), current_stage: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), index: z.number().int().nullable() }).nullable(), job: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable() }).nullable(), interviews: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), title: z.string().nullable(), starting_at: z.iso.datetime().nullable(), ending_at: z.iso.datetime().nullable(), location: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), canceled: z.boolean().nullable() })), offers: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), status: z.enum(["ACCEPTED", "DECLINED", "SENT", "APPROVED", "DRAFT", "ABANDONED"]).nullable() })) })) }) });

export type PutAtsApplicationsApplicationIdStageParameterApplicationId = z.infer<typeof PutAtsApplicationsApplicationIdStageParameterApplicationId>;
export const PutAtsApplicationsApplicationIdStageParameterApplicationId = /* @__PURE__ */ z.string();

export type PutAtsApplicationsApplicationIdStagePositiveResponse = z.infer<typeof PutAtsApplicationsApplicationIdStagePositiveResponse>;
export const PutAtsApplicationsApplicationIdStagePositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PutAtsApplicationsApplicationIdStageRequestBody = z.infer<typeof PutAtsApplicationsApplicationIdStageRequestBody>;
export const PutAtsApplicationsApplicationIdStageRequestBody = /* @__PURE__ */ z.strictObject({ stage_id: z.string(), remote_fields: z.strictObject({ workday: z.strictObject({ Workflow_Step_ID: z.string(), Step_Type: z.enum(["Next_Step_Reference", "Disposition_Step_Reference"]) }).partial() }).partial().and(z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial()).optional() });

export type PostAtsApplicationsApplicationIdResultLinksParameterApplicationId = z.infer<typeof PostAtsApplicationsApplicationIdResultLinksParameterApplicationId>;
export const PostAtsApplicationsApplicationIdResultLinksParameterApplicationId = /* @__PURE__ */ z.string();

export type PostAtsApplicationsApplicationIdResultLinksPositiveResponse = z.infer<typeof PostAtsApplicationsApplicationIdResultLinksPositiveResponse>;
export const PostAtsApplicationsApplicationIdResultLinksPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsApplicationsApplicationIdResultLinksRequestBody = z.infer<typeof PostAtsApplicationsApplicationIdResultLinksRequestBody>;
export const PostAtsApplicationsApplicationIdResultLinksRequestBody = /* @__PURE__ */ z.strictObject({ label: z.string(), url: z.url(), details: z.strictObject({ custom_field_name_prefix: z.string(), attributes: z.array(z.strictObject({ key: z.string(), value: z.string() })) }).optional(), remote_fields: z.strictObject({ icims: z.strictObject({ assessment_package_id: z.string() }).partial(), oracle: z.strictObject({ override_document_category: z.enum(["IRC_CANDIDATE_RESUME", "IRC_CANDIDATE_COVERLETTER", "MISC", "IRC_INTERNAL"]), multi_post_to_all_current_applications: z.boolean() }).partial() }).partial().and(z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial()).optional() });

export type PostAtsApplicationsApplicationIdNotesParameterApplicationId = z.infer<typeof PostAtsApplicationsApplicationIdNotesParameterApplicationId>;
export const PostAtsApplicationsApplicationIdNotesParameterApplicationId = /* @__PURE__ */ z.string();

export type PostAtsApplicationsApplicationIdNotesPositiveResponse = z.infer<typeof PostAtsApplicationsApplicationIdNotesPositiveResponse>;
export const PostAtsApplicationsApplicationIdNotesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsApplicationsApplicationIdNotesRequestBody = z.infer<typeof PostAtsApplicationsApplicationIdNotesRequestBody>;
export const PostAtsApplicationsApplicationIdNotesRequestBody = /* @__PURE__ */ z.strictObject({ content: z.string(), content_type: z.literal("PLAIN_TEXT"), remote_fields: z.strictObject({ teamtailor: z.strictObject({ user_id: z.string() }).partial(), greenhouse: z.strictObject({ visibility: z.enum(["admin_only", "private", "public"]) }).partial(), recruitee: z.strictObject({ visibility: z.unknown(), is_json: z.boolean() }).partial(), bullhorn: z.strictObject({ action: z.string() }).partial(), lever: z.strictObject({ perform_as: z.string() }).partial() }).partial().and(z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial()).optional() });

export type GetAtsApplicationsApplicationIdAttachmentsParameterApplicationId = z.infer<typeof GetAtsApplicationsApplicationIdAttachmentsParameterApplicationId>;
export const GetAtsApplicationsApplicationIdAttachmentsParameterApplicationId = /* @__PURE__ */ z.string();

export type GetAtsApplicationsApplicationIdAttachmentsPositiveResponse = z.infer<typeof GetAtsApplicationsApplicationIdAttachmentsPositiveResponse>;
export const GetAtsApplicationsApplicationIdAttachmentsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ results: z.array(z.strictObject({ type: z.enum(["CV", "COVER_LETTER", "OTHER"]), id: z.string(), remote_id: z.string(), data_url: z.string(), file_name: z.string(), content_type: z.string(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable() })) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsApplicationsApplicationIdAttachmentsParameterApplicationId = z.infer<typeof PostAtsApplicationsApplicationIdAttachmentsParameterApplicationId>;
export const PostAtsApplicationsApplicationIdAttachmentsParameterApplicationId = /* @__PURE__ */ z.string();

export type PostAtsApplicationsApplicationIdAttachmentsPositiveResponse = z.infer<typeof PostAtsApplicationsApplicationIdAttachmentsPositiveResponse>;
export const PostAtsApplicationsApplicationIdAttachmentsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsApplicationsApplicationIdAttachmentsRequestBody = z.infer<typeof PostAtsApplicationsApplicationIdAttachmentsRequestBody>;
export const PostAtsApplicationsApplicationIdAttachmentsRequestBody = /* @__PURE__ */ z.strictObject({ attachment: z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional(), type: z.enum(["CV", "COVER_LETTER", "OTHER"]) }), remote_fields: z.strictObject({ oracle: z.strictObject({ override_document_category: z.enum(["IRC_CANDIDATE_RESUME", "IRC_CANDIDATE_COVERLETTER", "MISC", "IRC_INTERNAL"]), multi_post_to_all_current_applications: z.boolean() }).partial() }).partial().and(z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial()).optional() });

export type PostAtsApplicationsApplicationIdRejectParameterApplicationId = z.infer<typeof PostAtsApplicationsApplicationIdRejectParameterApplicationId>;
export const PostAtsApplicationsApplicationIdRejectParameterApplicationId = /* @__PURE__ */ z.string();

export type PostAtsApplicationsApplicationIdRejectPositiveResponse = z.infer<typeof PostAtsApplicationsApplicationIdRejectPositiveResponse>;
export const PostAtsApplicationsApplicationIdRejectPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsApplicationsApplicationIdRejectRequestBody = z.infer<typeof PostAtsApplicationsApplicationIdRejectRequestBody>;
export const PostAtsApplicationsApplicationIdRejectRequestBody = /* @__PURE__ */ z.strictObject({ rejection_reason_id: z.string(), note: z.string().optional(), remote_fields: z.strictObject({ greenhouse: z.strictObject({ rejection_email: z.record(z.string(), z.unknown()) }).partial(), teamtailor: z.strictObject({ user_id: z.string() }).partial() }).partial().and(z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial()).optional() });

export type PostAtsApplicationsApplicationIdInterviewsParameterApplicationId = z.infer<typeof PostAtsApplicationsApplicationIdInterviewsParameterApplicationId>;
export const PostAtsApplicationsApplicationIdInterviewsParameterApplicationId = /* @__PURE__ */ z.string();

export type PostAtsApplicationsApplicationIdInterviewsPositiveResponse = z.infer<typeof PostAtsApplicationsApplicationIdInterviewsPositiveResponse>;
export const PostAtsApplicationsApplicationIdInterviewsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()) });

export type PostAtsApplicationsApplicationIdInterviewsRequestBody = z.infer<typeof PostAtsApplicationsApplicationIdInterviewsRequestBody>;
export const PostAtsApplicationsApplicationIdInterviewsRequestBody = /* @__PURE__ */ z.strictObject({ title: z.string(), start_time: z.string(), end_time: z.string(), interviewer_user_ids: z.array(z.string()), organizer_user_id: z.string(), location: z.strictObject({ type: z.enum(["PHYSICAL", "VIRTUAL"]), address: z.string().optional() }) });

export type PatchAtsApplicationsApplicationIdInterviewsParameterApplicationId = z.infer<typeof PatchAtsApplicationsApplicationIdInterviewsParameterApplicationId>;
export const PatchAtsApplicationsApplicationIdInterviewsParameterApplicationId = /* @__PURE__ */ z.string();

export type PatchAtsApplicationsApplicationIdInterviewsPositiveResponse = z.infer<typeof PatchAtsApplicationsApplicationIdInterviewsPositiveResponse>;
export const PatchAtsApplicationsApplicationIdInterviewsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()) });

export type PatchAtsApplicationsApplicationIdInterviewsRequestBody = z.infer<typeof PatchAtsApplicationsApplicationIdInterviewsRequestBody>;
export const PatchAtsApplicationsApplicationIdInterviewsRequestBody = /* @__PURE__ */ z.strictObject({ interview_id: z.string(), title: z.string(), start_time: z.string(), end_time: z.string(), interviewer_user_ids: z.array(z.string()), organizer_user_id: z.string(), location: z.strictObject({ type: z.enum(["PHYSICAL", "VIRTUAL"]), address: z.string().optional() }) });

export type GetAtsCandidatesParameterCursor = z.infer<typeof GetAtsCandidatesParameterCursor>;
export const GetAtsCandidatesParameterCursor = /* @__PURE__ */ z.string();

export type GetAtsCandidatesParameterPageSize = z.infer<typeof GetAtsCandidatesParameterPageSize>;
export const GetAtsCandidatesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAtsCandidatesParameterUpdatedAfter = z.infer<typeof GetAtsCandidatesParameterUpdatedAfter>;
export const GetAtsCandidatesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsCandidatesParameterIncludeDeleted = z.infer<typeof GetAtsCandidatesParameterIncludeDeleted>;
export const GetAtsCandidatesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsCandidatesParameterIgnoreUnsupportedFilters = z.infer<typeof GetAtsCandidatesParameterIgnoreUnsupportedFilters>;
export const GetAtsCandidatesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsCandidatesParameterIds = z.infer<typeof GetAtsCandidatesParameterIds>;
export const GetAtsCandidatesParameterIds = /* @__PURE__ */ z.string();

export type GetAtsCandidatesParameterRemoteIds = z.infer<typeof GetAtsCandidatesParameterRemoteIds>;
export const GetAtsCandidatesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsCandidatesParameterEmail = z.infer<typeof GetAtsCandidatesParameterEmail>;
export const GetAtsCandidatesParameterEmail = /* @__PURE__ */ z.email();

export type GetAtsCandidatesParameterJobIds = z.infer<typeof GetAtsCandidatesParameterJobIds>;
export const GetAtsCandidatesParameterJobIds = /* @__PURE__ */ z.string();

export type GetAtsCandidatesParameterFirstName = z.infer<typeof GetAtsCandidatesParameterFirstName>;
export const GetAtsCandidatesParameterFirstName = /* @__PURE__ */ z.string();

export type GetAtsCandidatesParameterLastName = z.infer<typeof GetAtsCandidatesParameterLastName>;
export const GetAtsCandidatesParameterLastName = /* @__PURE__ */ z.string();

export type GetAtsCandidatesPositiveResponse = z.infer<typeof GetAtsCandidatesPositiveResponse>;
export const GetAtsCandidatesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), company: z.string().nullable(), title: z.string().nullable(), confidential: z.boolean().nullable(), source: z.string().nullable(), phone_numbers: z.array(z.strictObject({ phone_number: z.string(), type: z.string().nullable().optional() })).default([]).nullable().default([]), email_addresses: z.array(z.strictObject({ email_address: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), type: z.string().nullable() })).default([]).nullable().default([]), social_media: z.array(z.strictObject({ link: z.string().nullable(), type: z.string().nullable(), username: z.string().nullable() }).partial()).default([]).nullable().default([]), location: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_url: z.url().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), applications: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), outcome: z.enum(["PENDING", "HIRED", "DECLINED"]).nullable(), rejection_reason_name: z.string().nullable(), rejected_at: z.iso.datetime().nullable(), remote_url: z.url().nullable(), changed_at: z.iso.datetime(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), current_stage: z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string().nullable(), index: z.number().int().nullable() }).nullable(), job: z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string() }).nullable() })), tags: z.array(z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string().nullable() })) })) }) });

export type PostAtsCandidatesPositiveResponse = z.infer<typeof PostAtsCandidatesPositiveResponse>;
export const PostAtsCandidatesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), company: z.string().nullable(), title: z.string().nullable(), confidential: z.boolean().nullable(), source: z.string().nullable(), phone_numbers: z.array(z.strictObject({ phone_number: z.string(), type: z.string().nullable().optional() })).default([]).nullable().default([]), email_addresses: z.array(z.strictObject({ email_address: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), type: z.string().nullable() })).default([]).nullable().default([]), social_media: z.array(z.strictObject({ link: z.string().nullable(), type: z.string().nullable(), username: z.string().nullable() }).partial()).default([]).nullable().default([]), location: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_url: z.url().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), applications: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), outcome: z.enum(["PENDING", "HIRED", "DECLINED"]).nullable(), rejection_reason_name: z.string().nullable(), rejected_at: z.iso.datetime().nullable(), remote_url: z.url().nullable(), changed_at: z.iso.datetime(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), current_stage: z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string().nullable(), index: z.number().int().nullable() }).nullable(), job: z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string() }).nullable() })), tags: z.array(z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string().nullable() })) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsCandidatesRequestBody = z.infer<typeof PostAtsCandidatesRequestBody>;
export const PostAtsCandidatesRequestBody = /* @__PURE__ */ z.strictObject({ candidate: z.strictObject({ first_name: z.string(), last_name: z.string(), email_address: z.email(), additional_email_addresses: z.array(z.strictObject({ type: z.enum(["PERSONAL", "WORK", "OTHER"]), email_address: z.email() })).optional(), company: z.string().optional(), title: z.string().optional(), phone_number: z.string().optional(), additional_phone_numbers: z.array(z.strictObject({ type: z.enum(["PERSONAL", "WORK", "OTHER"]), phone_number: z.string() })).optional(), location: z.strictObject({ city: z.string().optional(), country: z.string().regex(new RegExp("^[A-Z]{2}$")), state: z.string().optional(), street_1: z.string().optional(), zip_code: z.string().optional() }).optional(), gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(), availability_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), salary_expectations: z.strictObject({ period: z.enum(["MONTH", "YEAR"]), amount: z.number().min(-1.7976931348623157e+308) }).optional(), social_links: z.array(z.strictObject({ url: z.url() })).default([]) }), application: z.strictObject({ job_id: z.string(), stage_id: z.string().optional() }), screening_question_answers: z.array(z.strictObject({ question_id: z.string(), answer: z.union([z.string(), z.boolean(), z.number().min(-1.7976931348623157e+308), z.array(z.string()), z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional() })]) })).optional(), attachments: z.array(z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional(), type: z.enum(["CV", "COVER_LETTER", "OTHER"]) })).default([]), source: z.strictObject({ name: z.string(), unified_key: z.string(), id: z.string() }).partial().optional(), sourced_by: z.strictObject({ user_id: z.string() }).optional(), gdpr_consent: z.strictObject({ expires_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), given: z.boolean() }).partial().optional(), remote_fields: z.strictObject({ successfactors: z.strictObject({ Candidate: z.record(z.string(), z.unknown()), JobApplication: z.record(z.string(), z.unknown()), copyJobApplicationAttachments: z.boolean(), update_existing_candidate: z.boolean().nullable() }).partial(), personio: z.strictObject({ application: z.record(z.string(), z.unknown()) }).partial(), talentsoft: z.strictObject({ applicant: z.record(z.string(), z.unknown()), application: z.record(z.string(), z.unknown()) }).partial(), teamtailor: z.strictObject({ candidate: z.record(z.string(), z.unknown()), application: z.strictObject({ attributes: z.record(z.string(), z.unknown()) }).partial() }).partial(), greenhouse: z.strictObject({ candidate: z.record(z.string(), z.unknown()), application: z.record(z.string(), z.unknown()) }).partial(), lever: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), workable: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), workday: z.strictObject({ Candidate_Data: z.strictObject({ Name_Detail_Data: z.strictObject({ Middle_Name: z.string(), Social_Suffix_Reference: z.strictObject({ Predefined_Name_Component_ID: z.string() }) }).partial(), Language_Reference: z.strictObject({ WID: z.string() }), Job_Application_Data: z.strictObject({ Job_Applied_To_Data: z.strictObject({ Global_Personal_Information_Data: z.strictObject({ Date_of_Birth: z.string() }).partial() }).partial(), Resume_Data: z.strictObject({ Education_Data: z.array(z.strictObject({ School_Name: z.string(), First_Year_Attended: z.number().min(-1.7976931348623157e+308), Last_Year_Attended: z.number().min(-1.7976931348623157e+308), Field_of_Study_Reference: z.strictObject({ WID: z.string() }), Degree_Reference: z.strictObject({ WID: z.string() }), Grade_Average: z.string() }).partial()), Skill_Data: z.array(z.strictObject({ Skill_Name: z.string() }).partial()), Language_Data: z.array(z.strictObject({ Language_Reference: z.strictObject({ WID: z.string() }).partial(), Language: z.strictObject({ Native: z.boolean().optional(), Language_Ability: z.array(z.strictObject({ Language_Ability_Data: z.strictObject({ Language_Proficiency_Reference: z.strictObject({ WID: z.string() }), Language_Ability_Type_Reference: z.strictObject({ WID: z.string() }) }).partial() }).partial()) }) }).partial()), Experience_Data: z.array(z.strictObject({ Company_Name: z.string(), Title: z.string(), Location: z.string().optional(), Start_Date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), End_Date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), Currently_Work_Here: z.boolean().optional(), Description: z.string().optional() })) }).partial() }).partial(), Contact_Data: z.strictObject({ Location_Data: z.strictObject({ Address_Line_1: z.string(), Address_Line_2: z.string(), Region_Subdivision_1: z.string(), Country_Region_Reference: z.strictObject({ Country_Region_ID: z.string() }), Country_City_Reference: z.strictObject({ WID: z.string() }) }).partial() }).partial(), Worker_Reference: z.strictObject({ WID: z.string(), Employee_ID: z.string() }).partial() }).partial(), Override_Source_Reference_WID: z.string() }).partial(), zohorecruit: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), bullhorn: z.strictObject({ candidate: z.record(z.string(), z.unknown()), job_submission: z.record(z.string(), z.unknown()) }).partial(), smartrecruiters: z.strictObject({ candidate_with_questions: z.record(z.string(), z.unknown()), candidate_without_questions: z.record(z.string(), z.unknown()), candidate: z.record(z.string(), z.unknown()), consent_decisions: z.strictObject({ SINGLE: z.boolean(), SMART_RECRUIT: z.boolean(), SMART_CRM: z.boolean(), SMART_MESSAGE_SMS: z.boolean(), SMART_MESSAGE_WHATSAPP: z.boolean() }).partial() }).partial(), talentadore: z.strictObject({ applications: z.record(z.string(), z.unknown()) }).partial(), guidecom: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), dvinci: z.strictObject({ application: z.record(z.string(), z.unknown()), candidate: z.record(z.string(), z.unknown()) }).partial(), hrworks: z.strictObject({ jobApplication: z.record(z.string(), z.unknown()) }).partial(), jobylon: z.strictObject({ application: z.strictObject({ message: z.string() }).partial() }).partial(), avature: z.strictObject({ workflow: z.strictObject({ step: z.strictObject({ id: z.number().int() }) }).partial() }).partial(), recruitee: z.strictObject({ candidate: z.strictObject({ cover_letter_text: z.string() }).partial() }).partial(), rexx: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), umantis: z.strictObject({ person: z.record(z.string(), z.unknown()) }).partial(), piloga: z.strictObject({ candidate: z.strictObject({ street: z.string() }).partial() }).partial(), pinpoint: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), covetorest: z.strictObject({ candidate: z.strictObject({ mandant: z.number().min(-1.7976931348623157e+308) }).partial() }).partial() }).partial().and(z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial()).optional() });

export type GetAtsCandidatesCandidateIdAttachmentsParameterCandidateId = z.infer<typeof GetAtsCandidatesCandidateIdAttachmentsParameterCandidateId>;
export const GetAtsCandidatesCandidateIdAttachmentsParameterCandidateId = /* @__PURE__ */ z.string();

export type GetAtsCandidatesCandidateIdAttachmentsPositiveResponse = z.infer<typeof GetAtsCandidatesCandidateIdAttachmentsPositiveResponse>;
export const GetAtsCandidatesCandidateIdAttachmentsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ results: z.array(z.strictObject({ id: z.string().min(24).max(24).regex(new RegExp("^[1-9A-HJ-NP-Za-km-z]+$")), application_id: z.string().min(24).max(24).regex(new RegExp("^[1-9A-HJ-NP-Za-km-z]+$")).nullable(), candidate_id: z.string().min(24).max(24).regex(new RegExp("^[1-9A-HJ-NP-Za-km-z]+$")), type: z.enum(["CV", "COVER_LETTER", "OTHER"]), remote_id: z.string(), data_url: z.string(), file_name: z.string(), content_type: z.string(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable() })) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsCandidatesCandidateIdAttachmentsParameterCandidateId = z.infer<typeof PostAtsCandidatesCandidateIdAttachmentsParameterCandidateId>;
export const PostAtsCandidatesCandidateIdAttachmentsParameterCandidateId = /* @__PURE__ */ z.string();

export type PostAtsCandidatesCandidateIdAttachmentsPositiveResponse = z.infer<typeof PostAtsCandidatesCandidateIdAttachmentsPositiveResponse>;
export const PostAtsCandidatesCandidateIdAttachmentsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsCandidatesCandidateIdAttachmentsRequestBody = z.infer<typeof PostAtsCandidatesCandidateIdAttachmentsRequestBody>;
export const PostAtsCandidatesCandidateIdAttachmentsRequestBody = /* @__PURE__ */ z.strictObject({ attachment: z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional(), type: z.enum(["CV", "COVER_LETTER", "OTHER"]) }), remote_fields: z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial().optional() });

export type PostAtsCandidatesCandidateIdResultLinksParameterCandidateId = z.infer<typeof PostAtsCandidatesCandidateIdResultLinksParameterCandidateId>;
export const PostAtsCandidatesCandidateIdResultLinksParameterCandidateId = /* @__PURE__ */ z.string();

export type PostAtsCandidatesCandidateIdResultLinksPositiveResponse = z.infer<typeof PostAtsCandidatesCandidateIdResultLinksPositiveResponse>;
export const PostAtsCandidatesCandidateIdResultLinksPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsCandidatesCandidateIdResultLinksRequestBody = z.infer<typeof PostAtsCandidatesCandidateIdResultLinksRequestBody>;
export const PostAtsCandidatesCandidateIdResultLinksRequestBody = /* @__PURE__ */ z.strictObject({ label: z.string(), url: z.url(), details: z.strictObject({ custom_field_name_prefix: z.string(), attributes: z.array(z.strictObject({ key: z.string(), value: z.string() })) }).optional(), remote_fields: z.strictObject({ icims: z.strictObject({ assessment_package_id: z.string() }).partial(), oracle: z.strictObject({ override_document_category: z.enum(["IRC_CANDIDATE_RESUME", "IRC_CANDIDATE_COVERLETTER", "MISC", "IRC_INTERNAL"]), multi_post_to_all_current_applications: z.boolean() }).partial() }).partial().and(z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial()).optional() });

export type PostAtsCandidatesCandidateIdTagsParameterCandidateId = z.infer<typeof PostAtsCandidatesCandidateIdTagsParameterCandidateId>;
export const PostAtsCandidatesCandidateIdTagsParameterCandidateId = /* @__PURE__ */ z.string();

export type PostAtsCandidatesCandidateIdTagsPositiveResponse = z.infer<typeof PostAtsCandidatesCandidateIdTagsPositiveResponse>;
export const PostAtsCandidatesCandidateIdTagsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsCandidatesCandidateIdTagsRequestBody = z.infer<typeof PostAtsCandidatesCandidateIdTagsRequestBody>;
export const PostAtsCandidatesCandidateIdTagsRequestBody = /* @__PURE__ */ z.strictObject({ tag: z.strictObject({ name: z.string().min(1) }), remote_fields: z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial().optional() });

export type DeleteAtsCandidatesCandidateIdTagsParameterCandidateId = z.infer<typeof DeleteAtsCandidatesCandidateIdTagsParameterCandidateId>;
export const DeleteAtsCandidatesCandidateIdTagsParameterCandidateId = /* @__PURE__ */ z.string();

export type DeleteAtsCandidatesCandidateIdTagsPositiveResponse = z.infer<typeof DeleteAtsCandidatesCandidateIdTagsPositiveResponse>;
export const DeleteAtsCandidatesCandidateIdTagsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type DeleteAtsCandidatesCandidateIdTagsRequestBody = z.infer<typeof DeleteAtsCandidatesCandidateIdTagsRequestBody>;
export const DeleteAtsCandidatesCandidateIdTagsRequestBody = /* @__PURE__ */ z.strictObject({ tag: z.strictObject({ name: z.string() }), remote_fields: z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial().optional() });

export type GetAtsTagsParameterCursor = z.infer<typeof GetAtsTagsParameterCursor>;
export const GetAtsTagsParameterCursor = /* @__PURE__ */ z.string();

export type GetAtsTagsParameterPageSize = z.infer<typeof GetAtsTagsParameterPageSize>;
export const GetAtsTagsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAtsTagsParameterUpdatedAfter = z.infer<typeof GetAtsTagsParameterUpdatedAfter>;
export const GetAtsTagsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsTagsParameterIncludeDeleted = z.infer<typeof GetAtsTagsParameterIncludeDeleted>;
export const GetAtsTagsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsTagsParameterIgnoreUnsupportedFilters = z.infer<typeof GetAtsTagsParameterIgnoreUnsupportedFilters>;
export const GetAtsTagsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsTagsParameterIds = z.infer<typeof GetAtsTagsParameterIds>;
export const GetAtsTagsParameterIds = /* @__PURE__ */ z.string();

export type GetAtsTagsParameterRemoteIds = z.infer<typeof GetAtsTagsParameterRemoteIds>;
export const GetAtsTagsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsTagsPositiveResponse = z.infer<typeof GetAtsTagsPositiveResponse>;
export const GetAtsTagsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable() })) }) });

export type GetAtsApplicationStagesParameterCursor = z.infer<typeof GetAtsApplicationStagesParameterCursor>;
export const GetAtsApplicationStagesParameterCursor = /* @__PURE__ */ z.string();

export type GetAtsApplicationStagesParameterPageSize = z.infer<typeof GetAtsApplicationStagesParameterPageSize>;
export const GetAtsApplicationStagesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAtsApplicationStagesParameterUpdatedAfter = z.infer<typeof GetAtsApplicationStagesParameterUpdatedAfter>;
export const GetAtsApplicationStagesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsApplicationStagesParameterIncludeDeleted = z.infer<typeof GetAtsApplicationStagesParameterIncludeDeleted>;
export const GetAtsApplicationStagesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsApplicationStagesParameterIgnoreUnsupportedFilters = z.infer<typeof GetAtsApplicationStagesParameterIgnoreUnsupportedFilters>;
export const GetAtsApplicationStagesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsApplicationStagesParameterIds = z.infer<typeof GetAtsApplicationStagesParameterIds>;
export const GetAtsApplicationStagesParameterIds = /* @__PURE__ */ z.string();

export type GetAtsApplicationStagesParameterRemoteIds = z.infer<typeof GetAtsApplicationStagesParameterRemoteIds>;
export const GetAtsApplicationStagesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsApplicationStagesPositiveResponse = z.infer<typeof GetAtsApplicationStagesPositiveResponse>;
export const GetAtsApplicationStagesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable() })) }) });

export type GetAtsJobsParameterCursor = z.infer<typeof GetAtsJobsParameterCursor>;
export const GetAtsJobsParameterCursor = /* @__PURE__ */ z.string();

export type GetAtsJobsParameterPageSize = z.infer<typeof GetAtsJobsParameterPageSize>;
export const GetAtsJobsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAtsJobsParameterUpdatedAfter = z.infer<typeof GetAtsJobsParameterUpdatedAfter>;
export const GetAtsJobsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsJobsParameterIncludeDeleted = z.infer<typeof GetAtsJobsParameterIncludeDeleted>;
export const GetAtsJobsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsJobsParameterIgnoreUnsupportedFilters = z.infer<typeof GetAtsJobsParameterIgnoreUnsupportedFilters>;
export const GetAtsJobsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsJobsParameterIds = z.infer<typeof GetAtsJobsParameterIds>;
export const GetAtsJobsParameterIds = /* @__PURE__ */ z.string();

export type GetAtsJobsParameterRemoteIds = z.infer<typeof GetAtsJobsParameterRemoteIds>;
export const GetAtsJobsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsJobsParameterJobCodes = z.infer<typeof GetAtsJobsParameterJobCodes>;
export const GetAtsJobsParameterJobCodes = /* @__PURE__ */ z.string();

export type GetAtsJobsParameterPostUrl = z.infer<typeof GetAtsJobsParameterPostUrl>;
export const GetAtsJobsParameterPostUrl = /* @__PURE__ */ z.string();

export type GetAtsJobsParameterStatus = z.infer<typeof GetAtsJobsParameterStatus>;
export const GetAtsJobsParameterStatus = /* @__PURE__ */ z.enum(["OPEN", "CLOSED", "DRAFT", "ARCHIVED"]);

export type GetAtsJobsParameterStatuses = z.infer<typeof GetAtsJobsParameterStatuses>;
export const GetAtsJobsParameterStatuses = /* @__PURE__ */ z.string();

export type GetAtsJobsParameterEmploymentTypes = z.infer<typeof GetAtsJobsParameterEmploymentTypes>;
export const GetAtsJobsParameterEmploymentTypes = /* @__PURE__ */ z.string();

export type GetAtsJobsParameterVisibilities = z.infer<typeof GetAtsJobsParameterVisibilities>;
export const GetAtsJobsParameterVisibilities = /* @__PURE__ */ z.string();

export type GetAtsJobsParameterRemoteCreatedAfter = z.infer<typeof GetAtsJobsParameterRemoteCreatedAfter>;
export const GetAtsJobsParameterRemoteCreatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsJobsParameterNameContains = z.infer<typeof GetAtsJobsParameterNameContains>;
export const GetAtsJobsParameterNameContains = /* @__PURE__ */ z.string();

export type GetAtsJobsPositiveResponse = z.infer<typeof GetAtsJobsPositiveResponse>;
export const GetAtsJobsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), job_code: z.string().nullable(), description: z.string().nullable(), confidential: z.boolean().nullable(), weekly_hours: z.number().min(-1.7976931348623157e+308).nullable(), employment_type: z.union([z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "SEASONAL", "INTERNSHIP"]), z.string(), z.null()]).optional(), status: z.union([z.enum(["OPEN", "CLOSED", "DRAFT", "ARCHIVED"]), z.string(), z.null()]).optional(), visibility: z.union([z.enum(["PUBLIC", "INTERNAL", "UNLISTED", "CONFIDENTIAL"]), z.string(), z.null()]).optional(), category: z.string().nullable(), department: z.string().nullable(), post_url: z.string().nullable(), experience_level: z.string().nullable(), remote_work_status: z.union([z.enum(["REMOTE", "HYBRID", "TEMPORARY", "ON_SITE"]), z.string(), z.null()]).optional(), salary_amount: z.number().min(-1.7976931348623157e+308).nullable(), salary_amount_from: z.number().min(-1.7976931348623157e+308).nullable(), salary_amount_to: z.number().min(-1.7976931348623157e+308).nullable(), salary_currency: z.string().nullable(), salary_period: z.union([z.enum(["YEAR", "MONTH", "TWO_WEEKS", "WEEK", "DAY", "HOUR"]), z.string(), z.null()]).optional(), location: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_url: z.url().nullable(), opened_at: z.iso.datetime().nullable(), closed_at: z.iso.datetime().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), contact_id: z.string().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), stages: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), index: z.number().int().nullable().optional() })), screening_questions: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), title: z.string().nullable(), description: z.string().nullable(), format: z.union([z.strictObject({ display_type: z.enum(["SINGLE_LINE", "MULTI_LINE", "EMAIL", "URL"]).nullable().optional(), max_length: z.number().int().nullable().optional(), type: z.literal("TEXT") }), z.strictObject({ display_type: z.enum(["SLIDER", "FIELD"]).default("FIELD").nullable().default("FIELD"), max: z.number().min(-1.7976931348623157e+308).nullable().optional(), min: z.number().min(-1.7976931348623157e+308).nullable().optional(), type: z.literal("NUMBER") }), z.strictObject({ accepted_mime_types: z.array(z.string()).nullable().optional(), max_file_size_bytes: z.number().int().nullable().optional(), type: z.literal("FILE") }), z.strictObject({ display_type: z.enum(["DROPDOWN", "RADIO"]).nullable().optional(), options: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable().optional(), name: z.string() })), type: z.literal("SINGLE_SELECT") }), z.strictObject({ type: z.literal("BOOLEAN") }), z.strictObject({ type: z.literal("DATE") }), z.strictObject({ options: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable().optional(), name: z.string() })), type: z.literal("MULTI_SELECT") }), z.strictObject({ type: z.literal("INFORMATION") }), z.strictObject({ raw_question: z.unknown().optional(), type: z.literal("UNKNOWN") }), z.null()]).optional(), category: z.enum(["EEO", "DEMOGRAPHIC"]).nullable(), index: z.number().int().nullable().optional(), required: z.boolean().nullable(), precondition_question_id: z.string().min(24).max(24).regex(new RegExp("^[1-9A-HJ-NP-Za-km-z]+$")).nullable().optional(), precondition_options: z.union([z.array(z.string().min(24).max(24).regex(new RegExp("^[1-9A-HJ-NP-Za-km-z]+$"))), z.array(z.boolean()), z.null()]).default(null) })), job_postings: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), title: z.string().nullable(), description_html: z.string().nullable(), status: z.enum(["ACTIVE", "INACTIVE", "DRAFT"]).nullable(), visibility: z.enum(["PUBLIC", "INTERNAL", "UNLISTED"]).nullable(), url: z.string().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() })), hiring_team: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), hiring_team_roles: z.array(z.enum(["RECRUITER", "HIRING_MANAGER", "COORDINATOR", "SOURCER", "INTERVIEWER"])), job_roles: z.array(z.strictObject({ remote_id: z.string().nullable(), remote_label: z.string().nullable(), scope: z.enum(["SYSTEM", "JOB"]).nullable(), unified_type: z.enum(["HIRING_MANAGER", "RECRUITER", "COORDINATOR", "SOURCER", "INTERVIEWER", "ADMIN"]).nullable() })) })) })) }) });

export type PostAtsJobsJobIdApplicationsParameterJobId = z.infer<typeof PostAtsJobsJobIdApplicationsParameterJobId>;
export const PostAtsJobsJobIdApplicationsParameterJobId = /* @__PURE__ */ z.string();

export type PostAtsJobsJobIdApplicationsPositiveResponse = z.infer<typeof PostAtsJobsJobIdApplicationsPositiveResponse>;
export const PostAtsJobsJobIdApplicationsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), outcome: z.enum(["PENDING", "HIRED", "DECLINED"]).nullable(), rejection_reason_name: z.string().nullable(), rejected_at: z.iso.datetime().nullable(), current_stage_id: z.string().nullable(), job_id: z.string().nullable(), candidate_id: z.string().nullable(), screening_question_answers: z.array(z.union([z.strictObject({ answer: z.strictObject({ content: z.string().nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("TEXT") }) }), z.strictObject({ answer: z.strictObject({ choice: z.string().nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("SINGLE_SELECT") }) }), z.strictObject({ answer: z.strictObject({ choices: z.array(z.string()).default([]) }).partial(), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("MULTI_SELECT") }) }), z.strictObject({ answer: z.strictObject({ checked: z.boolean().nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("BOOLEAN") }) }), z.strictObject({ answer: z.strictObject({ number: z.number().min(-1.7976931348623157e+308).nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("NUMBER") }) }), z.strictObject({ answer: z.strictObject({ date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("DATE") }) }), z.strictObject({ answer: z.strictObject({ raw: z.null() }).partial(), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("UNKNOWN") }) })])).default([]).nullable().default([]), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_url: z.url().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), current_stage: z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string().nullable(), index: z.number().int().nullable() }).nullable(), job: z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string() }).nullable(), candidate: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), company: z.string().nullable(), title: z.string().nullable(), confidential: z.boolean().nullable(), source: z.string().nullable(), phone_numbers: z.array(z.strictObject({ phone_number: z.string(), type: z.string().nullable().optional() })).default([]).nullable().default([]), email_addresses: z.array(z.strictObject({ email_address: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), type: z.string().nullable() })).default([]).nullable().default([]), social_media: z.array(z.strictObject({ link: z.string().nullable(), type: z.string().nullable(), username: z.string().nullable() }).partial()).default([]).nullable().default([]), location: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_url: z.url().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), tags: z.array(z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string().nullable() })) }).nullable() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsJobsJobIdApplicationsRequestBody = z.infer<typeof PostAtsJobsJobIdApplicationsRequestBody>;
export const PostAtsJobsJobIdApplicationsRequestBody = /* @__PURE__ */ z.strictObject({ stage_id: z.string().optional(), candidate: z.strictObject({ first_name: z.string(), last_name: z.string(), email_address: z.email(), additional_email_addresses: z.array(z.strictObject({ type: z.enum(["PERSONAL", "WORK", "OTHER"]), email_address: z.email() })).optional(), company: z.string().optional(), title: z.string().optional(), phone_number: z.string().optional(), additional_phone_numbers: z.array(z.strictObject({ type: z.enum(["PERSONAL", "WORK", "OTHER"]), phone_number: z.string() })).optional(), location: z.strictObject({ city: z.string().optional(), country: z.string().regex(new RegExp("^[A-Z]{2}$")), state: z.string().optional(), street_1: z.string().optional(), zip_code: z.string().optional() }).optional(), gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(), availability_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), salary_expectations: z.strictObject({ period: z.enum(["MONTH", "YEAR"]), amount: z.number().min(-1.7976931348623157e+308) }).optional(), social_links: z.array(z.strictObject({ url: z.url() })).default([]) }), attachments: z.array(z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional(), type: z.enum(["CV", "COVER_LETTER", "OTHER"]) })).default([]), source: z.strictObject({ name: z.string(), unified_key: z.string(), id: z.string() }).partial().optional(), sourced_by: z.strictObject({ user_id: z.string() }).optional(), gdpr_consent: z.strictObject({ expires_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), given: z.boolean() }).partial().optional(), remote_fields: z.strictObject({ successfactors: z.strictObject({ Candidate: z.record(z.string(), z.unknown()), JobApplication: z.record(z.string(), z.unknown()), copyJobApplicationAttachments: z.boolean(), update_existing_candidate: z.boolean().nullable() }).partial(), personio: z.strictObject({ application: z.record(z.string(), z.unknown()) }).partial(), talentsoft: z.strictObject({ applicant: z.record(z.string(), z.unknown()), application: z.record(z.string(), z.unknown()) }).partial(), teamtailor: z.strictObject({ candidate: z.record(z.string(), z.unknown()), application: z.strictObject({ attributes: z.record(z.string(), z.unknown()) }).partial() }).partial(), greenhouse: z.strictObject({ candidate: z.record(z.string(), z.unknown()), application: z.record(z.string(), z.unknown()) }).partial(), lever: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), workable: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), workday: z.strictObject({ Candidate_Data: z.strictObject({ Name_Detail_Data: z.strictObject({ Middle_Name: z.string(), Social_Suffix_Reference: z.strictObject({ Predefined_Name_Component_ID: z.string() }) }).partial(), Language_Reference: z.strictObject({ WID: z.string() }), Job_Application_Data: z.strictObject({ Job_Applied_To_Data: z.strictObject({ Global_Personal_Information_Data: z.strictObject({ Date_of_Birth: z.string() }).partial() }).partial(), Resume_Data: z.strictObject({ Education_Data: z.array(z.strictObject({ School_Name: z.string(), First_Year_Attended: z.number().min(-1.7976931348623157e+308), Last_Year_Attended: z.number().min(-1.7976931348623157e+308), Field_of_Study_Reference: z.strictObject({ WID: z.string() }), Degree_Reference: z.strictObject({ WID: z.string() }), Grade_Average: z.string() }).partial()), Skill_Data: z.array(z.strictObject({ Skill_Name: z.string() }).partial()), Language_Data: z.array(z.strictObject({ Language_Reference: z.strictObject({ WID: z.string() }).partial(), Language: z.strictObject({ Native: z.boolean().optional(), Language_Ability: z.array(z.strictObject({ Language_Ability_Data: z.strictObject({ Language_Proficiency_Reference: z.strictObject({ WID: z.string() }), Language_Ability_Type_Reference: z.strictObject({ WID: z.string() }) }).partial() }).partial()) }) }).partial()), Experience_Data: z.array(z.strictObject({ Company_Name: z.string(), Title: z.string(), Location: z.string().optional(), Start_Date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), End_Date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), Currently_Work_Here: z.boolean().optional(), Description: z.string().optional() })) }).partial() }).partial(), Contact_Data: z.strictObject({ Location_Data: z.strictObject({ Address_Line_1: z.string(), Address_Line_2: z.string(), Region_Subdivision_1: z.string(), Country_Region_Reference: z.strictObject({ Country_Region_ID: z.string() }), Country_City_Reference: z.strictObject({ WID: z.string() }) }).partial() }).partial(), Worker_Reference: z.strictObject({ WID: z.string(), Employee_ID: z.string() }).partial() }).partial(), Override_Source_Reference_WID: z.string() }).partial(), zohorecruit: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), bullhorn: z.strictObject({ candidate: z.record(z.string(), z.unknown()), job_submission: z.record(z.string(), z.unknown()) }).partial(), smartrecruiters: z.strictObject({ candidate_with_questions: z.record(z.string(), z.unknown()), candidate_without_questions: z.record(z.string(), z.unknown()), candidate: z.record(z.string(), z.unknown()), consent_decisions: z.strictObject({ SINGLE: z.boolean(), SMART_RECRUIT: z.boolean(), SMART_CRM: z.boolean(), SMART_MESSAGE_SMS: z.boolean(), SMART_MESSAGE_WHATSAPP: z.boolean() }).partial() }).partial(), talentadore: z.strictObject({ applications: z.record(z.string(), z.unknown()) }).partial(), guidecom: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), dvinci: z.strictObject({ application: z.record(z.string(), z.unknown()), candidate: z.record(z.string(), z.unknown()) }).partial(), hrworks: z.strictObject({ jobApplication: z.record(z.string(), z.unknown()) }).partial(), jobylon: z.strictObject({ application: z.strictObject({ message: z.string() }).partial() }).partial(), avature: z.strictObject({ workflow: z.strictObject({ step: z.strictObject({ id: z.number().int() }) }).partial() }).partial(), recruitee: z.strictObject({ candidate: z.strictObject({ cover_letter_text: z.string() }).partial() }).partial(), rexx: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), umantis: z.strictObject({ person: z.record(z.string(), z.unknown()) }).partial(), piloga: z.strictObject({ candidate: z.strictObject({ street: z.string() }).partial() }).partial(), pinpoint: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), covetorest: z.strictObject({ candidate: z.strictObject({ mandant: z.number().min(-1.7976931348623157e+308) }).partial() }).partial() }).partial().and(z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial()).optional(), screening_question_answers: z.array(z.strictObject({ question_id: z.string(), answer: z.union([z.string(), z.boolean(), z.number().min(-1.7976931348623157e+308), z.array(z.string()), z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional() })]) })).optional() });

export type GetAtsUsersParameterCursor = z.infer<typeof GetAtsUsersParameterCursor>;
export const GetAtsUsersParameterCursor = /* @__PURE__ */ z.string();

export type GetAtsUsersParameterPageSize = z.infer<typeof GetAtsUsersParameterPageSize>;
export const GetAtsUsersParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAtsUsersParameterUpdatedAfter = z.infer<typeof GetAtsUsersParameterUpdatedAfter>;
export const GetAtsUsersParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsUsersParameterIncludeDeleted = z.infer<typeof GetAtsUsersParameterIncludeDeleted>;
export const GetAtsUsersParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsUsersParameterIgnoreUnsupportedFilters = z.infer<typeof GetAtsUsersParameterIgnoreUnsupportedFilters>;
export const GetAtsUsersParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsUsersParameterIds = z.infer<typeof GetAtsUsersParameterIds>;
export const GetAtsUsersParameterIds = /* @__PURE__ */ z.string();

export type GetAtsUsersParameterRemoteIds = z.infer<typeof GetAtsUsersParameterRemoteIds>;
export const GetAtsUsersParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsUsersParameterEmails = z.infer<typeof GetAtsUsersParameterEmails>;
export const GetAtsUsersParameterEmails = /* @__PURE__ */ z.string();

export type GetAtsUsersPositiveResponse = z.infer<typeof GetAtsUsersPositiveResponse>;
export const GetAtsUsersPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), status: z.enum(["ACTIVE", "INACTIVE"]).nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), system_roles: z.array(z.strictObject({ remote_id: z.string().nullable(), remote_label: z.string().nullable(), scope: z.enum(["SYSTEM", "JOB"]).nullable(), unified_type: z.enum(["HIRING_MANAGER", "RECRUITER", "COORDINATOR", "SOURCER", "INTERVIEWER", "ADMIN"]).nullable() })) })) }) });

export type GetAtsRolesParameterCursor = z.infer<typeof GetAtsRolesParameterCursor>;
export const GetAtsRolesParameterCursor = /* @__PURE__ */ z.string();

export type GetAtsRolesParameterPageSize = z.infer<typeof GetAtsRolesParameterPageSize>;
export const GetAtsRolesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAtsRolesParameterUpdatedAfter = z.infer<typeof GetAtsRolesParameterUpdatedAfter>;
export const GetAtsRolesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsRolesParameterIncludeDeleted = z.infer<typeof GetAtsRolesParameterIncludeDeleted>;
export const GetAtsRolesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsRolesParameterIgnoreUnsupportedFilters = z.infer<typeof GetAtsRolesParameterIgnoreUnsupportedFilters>;
export const GetAtsRolesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsRolesParameterIds = z.infer<typeof GetAtsRolesParameterIds>;
export const GetAtsRolesParameterIds = /* @__PURE__ */ z.string();

export type GetAtsRolesParameterRemoteIds = z.infer<typeof GetAtsRolesParameterRemoteIds>;
export const GetAtsRolesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsRolesParameterScopes = z.infer<typeof GetAtsRolesParameterScopes>;
export const GetAtsRolesParameterScopes = /* @__PURE__ */ z.string();

export type GetAtsRolesPositiveResponse = z.infer<typeof GetAtsRolesPositiveResponse>;
export const GetAtsRolesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), remote_label: z.string().nullable(), scope: z.enum(["SYSTEM", "JOB"]).nullable(), unified_type: z.enum(["HIRING_MANAGER", "RECRUITER", "COORDINATOR", "SOURCER", "INTERVIEWER", "ADMIN"]).nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable() })) }) });

export type GetAtsOffersParameterCursor = z.infer<typeof GetAtsOffersParameterCursor>;
export const GetAtsOffersParameterCursor = /* @__PURE__ */ z.string();

export type GetAtsOffersParameterPageSize = z.infer<typeof GetAtsOffersParameterPageSize>;
export const GetAtsOffersParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAtsOffersParameterUpdatedAfter = z.infer<typeof GetAtsOffersParameterUpdatedAfter>;
export const GetAtsOffersParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsOffersParameterIncludeDeleted = z.infer<typeof GetAtsOffersParameterIncludeDeleted>;
export const GetAtsOffersParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsOffersParameterIgnoreUnsupportedFilters = z.infer<typeof GetAtsOffersParameterIgnoreUnsupportedFilters>;
export const GetAtsOffersParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsOffersParameterIds = z.infer<typeof GetAtsOffersParameterIds>;
export const GetAtsOffersParameterIds = /* @__PURE__ */ z.string();

export type GetAtsOffersParameterRemoteIds = z.infer<typeof GetAtsOffersParameterRemoteIds>;
export const GetAtsOffersParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsOffersPositiveResponse = z.infer<typeof GetAtsOffersPositiveResponse>;
export const GetAtsOffersPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), status: z.enum(["ACCEPTED", "DECLINED", "SENT", "APPROVED", "DRAFT", "ABANDONED"]).nullable(), employment_start_date: z.iso.datetime().nullable(), application_id: z.string().nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), application: z.strictObject({ candidate: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), email_addresses: z.array(z.strictObject({ email_address: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), type: z.string().nullable() })).default([]).nullable().default([]) }).nullable(), job: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable() }).nullable() }).nullable() })) }) });

export type GetAtsRejectionReasonsParameterCursor = z.infer<typeof GetAtsRejectionReasonsParameterCursor>;
export const GetAtsRejectionReasonsParameterCursor = /* @__PURE__ */ z.string();

export type GetAtsRejectionReasonsParameterPageSize = z.infer<typeof GetAtsRejectionReasonsParameterPageSize>;
export const GetAtsRejectionReasonsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAtsRejectionReasonsParameterUpdatedAfter = z.infer<typeof GetAtsRejectionReasonsParameterUpdatedAfter>;
export const GetAtsRejectionReasonsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsRejectionReasonsParameterIncludeDeleted = z.infer<typeof GetAtsRejectionReasonsParameterIncludeDeleted>;
export const GetAtsRejectionReasonsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsRejectionReasonsParameterIgnoreUnsupportedFilters = z.infer<typeof GetAtsRejectionReasonsParameterIgnoreUnsupportedFilters>;
export const GetAtsRejectionReasonsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsRejectionReasonsParameterIds = z.infer<typeof GetAtsRejectionReasonsParameterIds>;
export const GetAtsRejectionReasonsParameterIds = /* @__PURE__ */ z.string();

export type GetAtsRejectionReasonsParameterRemoteIds = z.infer<typeof GetAtsRejectionReasonsParameterRemoteIds>;
export const GetAtsRejectionReasonsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsRejectionReasonsPositiveResponse = z.infer<typeof GetAtsRejectionReasonsPositiveResponse>;
export const GetAtsRejectionReasonsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable() })) }) });

export type GetAtsInterviewsParameterCursor = z.infer<typeof GetAtsInterviewsParameterCursor>;
export const GetAtsInterviewsParameterCursor = /* @__PURE__ */ z.string();

export type GetAtsInterviewsParameterPageSize = z.infer<typeof GetAtsInterviewsParameterPageSize>;
export const GetAtsInterviewsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAtsInterviewsParameterUpdatedAfter = z.infer<typeof GetAtsInterviewsParameterUpdatedAfter>;
export const GetAtsInterviewsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAtsInterviewsParameterIncludeDeleted = z.infer<typeof GetAtsInterviewsParameterIncludeDeleted>;
export const GetAtsInterviewsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsInterviewsParameterIgnoreUnsupportedFilters = z.infer<typeof GetAtsInterviewsParameterIgnoreUnsupportedFilters>;
export const GetAtsInterviewsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetAtsInterviewsParameterIds = z.infer<typeof GetAtsInterviewsParameterIds>;
export const GetAtsInterviewsParameterIds = /* @__PURE__ */ z.string();

export type GetAtsInterviewsParameterRemoteIds = z.infer<typeof GetAtsInterviewsParameterRemoteIds>;
export const GetAtsInterviewsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAtsInterviewsParameterJobIds = z.infer<typeof GetAtsInterviewsParameterJobIds>;
export const GetAtsInterviewsParameterJobIds = /* @__PURE__ */ z.string();

export type GetAtsInterviewsPositiveResponse = z.infer<typeof GetAtsInterviewsPositiveResponse>;
export const GetAtsInterviewsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), title: z.string().nullable(), starting_at: z.iso.datetime().nullable(), ending_at: z.iso.datetime().nullable(), location: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), video_conferencing_url: z.string().nullable(), application_id: z.string().nullable(), stage_id: z.string().nullable(), canceled: z.boolean().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), users: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional() })), application: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), outcome: z.enum(["PENDING", "HIRED", "DECLINED"]).nullable(), rejection_reason_name: z.string().nullable(), candidate: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), email_addresses: z.array(z.strictObject({ email_address: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), type: z.string().nullable() })).default([]).nullable().default([]) }).nullable(), job: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable() }).nullable() }).nullable() })) }) });

export type GetAtsActionsAtsCreateCandidatePositiveResponse = z.infer<typeof GetAtsActionsAtsCreateCandidatePositiveResponse>;
export const GetAtsActionsAtsCreateCandidatePositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ attachment_restrictions: z.strictObject({ total_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), types: z.strictObject({ CV: z.union([z.strictObject({ is_supported: z.literal(true), min_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]), COVER_LETTER: z.union([z.strictObject({ is_supported: z.literal(true), min_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]), OTHER: z.union([z.strictObject({ is_supported: z.literal(true), min_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]) }) }).nullable() }).partial() });

export type GetAtsActionsAtsCreateApplicationPositiveResponse = z.infer<typeof GetAtsActionsAtsCreateApplicationPositiveResponse>;
export const GetAtsActionsAtsCreateApplicationPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ attachment_restrictions: z.strictObject({ total_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), types: z.strictObject({ CV: z.union([z.strictObject({ is_supported: z.literal(true), min_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]), COVER_LETTER: z.union([z.strictObject({ is_supported: z.literal(true), min_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]), OTHER: z.union([z.strictObject({ is_supported: z.literal(true), min_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_amount: z.number().min(-1.7976931348623157e+308).nullable(), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]) }) }).nullable() }).partial() });

export type GetAtsActionsAtsAddApplicationAttachmentPositiveResponse = z.infer<typeof GetAtsActionsAtsAddApplicationAttachmentPositiveResponse>;
export const GetAtsActionsAtsAddApplicationAttachmentPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ attachment_restrictions: z.strictObject({ types: z.strictObject({ CV: z.union([z.strictObject({ is_supported: z.literal(true), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]), COVER_LETTER: z.union([z.strictObject({ is_supported: z.literal(true), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]), OTHER: z.union([z.strictObject({ is_supported: z.literal(true), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]) }) }).nullable() }).partial() });

export type GetAtsActionsAtsAddCandidateAttachmentPositiveResponse = z.infer<typeof GetAtsActionsAtsAddCandidateAttachmentPositiveResponse>;
export const GetAtsActionsAtsAddCandidateAttachmentPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ attachment_restrictions: z.strictObject({ types: z.strictObject({ CV: z.union([z.strictObject({ is_supported: z.literal(true), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]), COVER_LETTER: z.union([z.strictObject({ is_supported: z.literal(true), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]), OTHER: z.union([z.strictObject({ is_supported: z.literal(true), max_file_size_bytes: z.number().min(-1.7976931348623157e+308).nullable(), accepted_mime_types: z.array(z.string()).nullable() }), z.strictObject({ is_supported: z.literal(false) })]) }) }).nullable() }).partial() });

export type PostAtsImportTrackedApplicationPositiveResponse = z.infer<typeof PostAtsImportTrackedApplicationPositiveResponse>;
export const PostAtsImportTrackedApplicationPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string().min(24).max(24).regex(new RegExp("^[1-9A-HJ-NP-Za-km-z]+$")), tracked_at: z.iso.datetime().nullable(), imported_id: z.strictObject({ erecruiter: z.discriminatedUnion("id_type", [z.strictObject({ id_type: z.literal("application_and_job_remote_ids"), application_remote_id: z.string(), job_remote_id: z.string() }), z.strictObject({ id_type: z.literal("application_and_candidate_remote_ids"), candidate_remote_id: z.string(), application_remote_id: z.string() })]), successfactors: z.strictObject({ id_type: z.literal("application_remote_id"), application_remote_id: z.string() }), recruitee: z.strictObject({ id_type: z.literal("placement_id"), placement_id: z.string() }), greenhouse: z.strictObject({ id_type: z.literal("application_id"), application_id: z.string() }), onlyfy: z.strictObject({ id_type: z.literal("application_id"), application_id: z.string() }), smartrecruiters: z.strictObject({ id_type: z.literal("candidate_and_job_remote_ids"), candidate_remote_id: z.string(), job_remote_id: z.string() }) }).partial() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostAtsImportTrackedApplicationRequestBody = z.infer<typeof PostAtsImportTrackedApplicationRequestBody>;
export const PostAtsImportTrackedApplicationRequestBody = /* @__PURE__ */ z.strictObject({ erecruiter: z.discriminatedUnion("id_type", [z.strictObject({ id_type: z.literal("application_and_job_remote_ids"), application_remote_id: z.string(), job_remote_id: z.string() }), z.strictObject({ id_type: z.literal("application_and_candidate_remote_ids"), candidate_remote_id: z.string(), application_remote_id: z.string() })]).optional(), successfactors: z.strictObject({ id_type: z.literal("application_remote_id"), application_remote_id: z.string() }).optional(), recruitee: z.strictObject({ id_type: z.literal("placement_id"), placement_id: z.string() }).optional(), greenhouse: z.strictObject({ id_type: z.literal("application_id"), application_id: z.string() }).optional(), onlyfy: z.strictObject({ id_type: z.literal("application_id"), application_id: z.string() }).optional(), smartrecruiters: z.strictObject({ id_type: z.literal("candidate_and_job_remote_ids"), candidate_remote_id: z.string(), job_remote_id: z.string() }).optional(), tracked_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).nullable() });

export type PostAtsCustomAvionteSyncedJobsPositiveResponse = z.infer<typeof PostAtsCustomAvionteSyncedJobsPositiveResponse>;
export const PostAtsCustomAvionteSyncedJobsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()) });

export type PostAtsCustomAvionteSyncedJobsRequestBody = z.infer<typeof PostAtsCustomAvionteSyncedJobsRequestBody>;
export const PostAtsCustomAvionteSyncedJobsRequestBody = /* @__PURE__ */ z.strictObject({ job_remote_id: z.string().regex(new RegExp("^\\d+$")) });

export type DeleteAtsCustomAvionteSyncedJobsJobRemoteIdParameterJobRemoteId = z.infer<typeof DeleteAtsCustomAvionteSyncedJobsJobRemoteIdParameterJobRemoteId>;
export const DeleteAtsCustomAvionteSyncedJobsJobRemoteIdParameterJobRemoteId = /* @__PURE__ */ z.string();

export type DeleteAtsCustomAvionteSyncedJobsJobRemoteIdPositiveResponse = z.infer<typeof DeleteAtsCustomAvionteSyncedJobsJobRemoteIdPositiveResponse>;
export const DeleteAtsCustomAvionteSyncedJobsJobRemoteIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()) });

export type DeleteAtsCustomAvionteSyncedJobsJobRemoteIdRequestBody = z.infer<typeof DeleteAtsCustomAvionteSyncedJobsJobRemoteIdRequestBody>;
export const DeleteAtsCustomAvionteSyncedJobsJobRemoteIdRequestBody = /* @__PURE__ */ z.strictObject({  }).partial();

export type GetAssessmentPackagesPositiveResponse = z.infer<typeof GetAssessmentPackagesPositiveResponse>;
export const GetAssessmentPackagesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ packages: z.array(z.strictObject({ id: z.string(), name: z.string(), description: z.string(), updated_at: z.iso.datetime().nullable(), type: z.enum(["BEHAVIORAL", "VIDEO_INTERVIEW", "SKILLS_TEST", "BACKGROUND_CHECK", "REFERENCE_CHECK"]).nullable() })) }) });

export type PutAssessmentPackagesPositiveResponse = z.infer<typeof PutAssessmentPackagesPositiveResponse>;
export const PutAssessmentPackagesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PutAssessmentPackagesRequestBody = z.infer<typeof PutAssessmentPackagesRequestBody>;
export const PutAssessmentPackagesRequestBody = /* @__PURE__ */ z.strictObject({ packages: z.array(z.strictObject({ id: z.string(), type: z.enum(["BEHAVIORAL", "VIDEO_INTERVIEW", "SKILLS_TEST", "BACKGROUND_CHECK", "REFERENCE_CHECK"]), name: z.string(), description: z.string() })) });

export type GetAssessmentOrdersParameterCursor = z.infer<typeof GetAssessmentOrdersParameterCursor>;
export const GetAssessmentOrdersParameterCursor = /* @__PURE__ */ z.string();

export type GetAssessmentOrdersParameterPageSize = z.infer<typeof GetAssessmentOrdersParameterPageSize>;
export const GetAssessmentOrdersParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAssessmentOrdersParameterIds = z.infer<typeof GetAssessmentOrdersParameterIds>;
export const GetAssessmentOrdersParameterIds = /* @__PURE__ */ z.string();

export type GetAssessmentOrdersParameterStatuses = z.infer<typeof GetAssessmentOrdersParameterStatuses>;
export const GetAssessmentOrdersParameterStatuses = /* @__PURE__ */ z.string();

export type GetAssessmentOrdersParameterCreatedAfter = z.infer<typeof GetAssessmentOrdersParameterCreatedAfter>;
export const GetAssessmentOrdersParameterCreatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetAssessmentOrdersPositiveResponse = z.infer<typeof GetAssessmentOrdersPositiveResponse>;
export const GetAssessmentOrdersPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), package_id: z.string(), status: z.enum(["OPEN", "COMPLETED", "CANCELLED", "REJECTED"]), candidate: z.strictObject({ remote_id: z.string().nullable(), email: z.email(), first_name: z.string().nullable(), last_name: z.string().nullable(), phone: z.string().nullable() }), application: z.strictObject({ remote_id: z.string().nullable() }), job: z.strictObject({ remote_id: z.string().nullable(), name: z.string().nullable(), job_code: z.string().nullable(), description: z.string().nullable(), location: z.strictObject({ street_1: z.string().nullable(), street_2: z.string().nullable(), city: z.string().nullable(), state: z.string().nullable(), zip_code: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable() }).partial().nullable(), hiring_team: z.array(z.strictObject({ remote_id: z.string().nullable(), email: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), hiring_team_roles: z.array(z.enum(["RECRUITER", "HIRING_MANAGER"])) })) }) })) }) });

export type GetAssessmentOrdersOpenParameterCursor = z.infer<typeof GetAssessmentOrdersOpenParameterCursor>;
export const GetAssessmentOrdersOpenParameterCursor = /* @__PURE__ */ z.string();

export type GetAssessmentOrdersOpenParameterPageSize = z.infer<typeof GetAssessmentOrdersOpenParameterPageSize>;
export const GetAssessmentOrdersOpenParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAssessmentOrdersOpenPositiveResponse = z.infer<typeof GetAssessmentOrdersOpenPositiveResponse>;
export const GetAssessmentOrdersOpenPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), package_id: z.string(), candidate: z.strictObject({ remote_id: z.string().nullable(), email: z.email(), first_name: z.string().nullable(), last_name: z.string().nullable(), phone: z.string().nullable() }), application: z.strictObject({ remote_id: z.string().nullable() }), job: z.strictObject({ remote_id: z.string().nullable(), name: z.string().nullable(), job_code: z.string().nullable(), description: z.string().nullable(), location: z.strictObject({ street_1: z.string().nullable(), street_2: z.string().nullable(), city: z.string().nullable(), state: z.string().nullable(), zip_code: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable() }).partial().nullable(), hiring_team: z.array(z.strictObject({ remote_id: z.string().nullable(), email: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), hiring_team_roles: z.array(z.enum(["RECRUITER", "HIRING_MANAGER"])) })) }) })) }) });

export type PutAssessmentOrdersAssessmentOrderIdResultParameterAssessmentOrderId = z.infer<typeof PutAssessmentOrdersAssessmentOrderIdResultParameterAssessmentOrderId>;
export const PutAssessmentOrdersAssessmentOrderIdResultParameterAssessmentOrderId = /* @__PURE__ */ z.string();

export type PutAssessmentOrdersAssessmentOrderIdResultPositiveResponse = z.infer<typeof PutAssessmentOrdersAssessmentOrderIdResultPositiveResponse>;
export const PutAssessmentOrdersAssessmentOrderIdResultPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PutAssessmentOrdersAssessmentOrderIdResultRequestBody = z.infer<typeof PutAssessmentOrdersAssessmentOrderIdResultRequestBody>;
export const PutAssessmentOrdersAssessmentOrderIdResultRequestBody = /* @__PURE__ */ z.strictObject({ status: z.enum(["COMPLETED", "CANCELLED", "OPEN"]), result_url: z.url(), completed_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), score: z.number().min(-1.7976931348623157e+308).optional(), max_score: z.number().min(-1.7976931348623157e+308).optional(), attributes: z.array(z.union([z.strictObject({ type: z.literal("TEXT"), label: z.string(), value: z.string() }), z.strictObject({ type: z.literal("SUB_RESULT"), id: z.string(), label: z.string(), score: z.strictObject({ value: z.number().min(-1.7976931348623157e+308), max: z.number().min(1) }), status: z.enum(["COMPLETED", "CANCELLED"]) })])).default([]), attachments: z.array(z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional() })).max(5).default([]), remote_fields: z.strictObject({ smartrecruiters: z.strictObject({ scoreLabel: z.string() }).partial(), recruitee: z.strictObject({ subtitle: z.string() }).partial() }).partial().optional() });

export type GetLmsUsersParameterCursor = z.infer<typeof GetLmsUsersParameterCursor>;
export const GetLmsUsersParameterCursor = /* @__PURE__ */ z.string();

export type GetLmsUsersParameterPageSize = z.infer<typeof GetLmsUsersParameterPageSize>;
export const GetLmsUsersParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetLmsUsersParameterUpdatedAfter = z.infer<typeof GetLmsUsersParameterUpdatedAfter>;
export const GetLmsUsersParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetLmsUsersParameterIncludeDeleted = z.infer<typeof GetLmsUsersParameterIncludeDeleted>;
export const GetLmsUsersParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetLmsUsersParameterIgnoreUnsupportedFilters = z.infer<typeof GetLmsUsersParameterIgnoreUnsupportedFilters>;
export const GetLmsUsersParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetLmsUsersParameterIds = z.infer<typeof GetLmsUsersParameterIds>;
export const GetLmsUsersParameterIds = /* @__PURE__ */ z.string();

export type GetLmsUsersParameterRemoteIds = z.infer<typeof GetLmsUsersParameterRemoteIds>;
export const GetLmsUsersParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetLmsUsersParameterWorkEmails = z.infer<typeof GetLmsUsersParameterWorkEmails>;
export const GetLmsUsersParameterWorkEmails = /* @__PURE__ */ z.string();

export type GetLmsUsersPositiveResponse = z.infer<typeof GetLmsUsersPositiveResponse>;
export const GetLmsUsersPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), work_email: z.string().nullable(), status: z.enum(["ACTIVE", "INACTIVE"]).nullable(), remote_created_at: z.iso.datetime().nullable(), remote_deleted_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_data: z.record(z.string(), z.unknown()).nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })) })) }) });

export type GetLmsCourseProgressionsParameterCursor = z.infer<typeof GetLmsCourseProgressionsParameterCursor>;
export const GetLmsCourseProgressionsParameterCursor = /* @__PURE__ */ z.string();

export type GetLmsCourseProgressionsParameterPageSize = z.infer<typeof GetLmsCourseProgressionsParameterPageSize>;
export const GetLmsCourseProgressionsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetLmsCourseProgressionsParameterUpdatedAfter = z.infer<typeof GetLmsCourseProgressionsParameterUpdatedAfter>;
export const GetLmsCourseProgressionsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetLmsCourseProgressionsParameterIncludeDeleted = z.infer<typeof GetLmsCourseProgressionsParameterIncludeDeleted>;
export const GetLmsCourseProgressionsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetLmsCourseProgressionsParameterIgnoreUnsupportedFilters = z.infer<typeof GetLmsCourseProgressionsParameterIgnoreUnsupportedFilters>;
export const GetLmsCourseProgressionsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetLmsCourseProgressionsParameterIds = z.infer<typeof GetLmsCourseProgressionsParameterIds>;
export const GetLmsCourseProgressionsParameterIds = /* @__PURE__ */ z.string();

export type GetLmsCourseProgressionsParameterRemoteIds = z.infer<typeof GetLmsCourseProgressionsParameterRemoteIds>;
export const GetLmsCourseProgressionsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetLmsCourseProgressionsParameterUserIds = z.infer<typeof GetLmsCourseProgressionsParameterUserIds>;
export const GetLmsCourseProgressionsParameterUserIds = /* @__PURE__ */ z.string();

export type GetLmsCourseProgressionsParameterCourseIds = z.infer<typeof GetLmsCourseProgressionsParameterCourseIds>;
export const GetLmsCourseProgressionsParameterCourseIds = /* @__PURE__ */ z.string();

export type GetLmsCourseProgressionsPositiveResponse = z.infer<typeof GetLmsCourseProgressionsPositiveResponse>;
export const GetLmsCourseProgressionsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), user_id: z.string(), course_revision_id: z.string(), status: z.enum(["ENROLLED", "IN_PROGRESS", "COMPLETED", "DROPPED"]).nullable(), enrolled_at: z.iso.datetime().nullable(), completed_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), user: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), work_email: z.string().nullable() }), course_revision: z.strictObject({ id: z.string(), remote_id: z.string(), title: z.string().nullable(), course: z.strictObject({ id: z.string(), remote_id: z.string() }).nullable() }) })) }) });

export type PostLmsCourseProgressionsPositiveResponse = z.infer<typeof PostLmsCourseProgressionsPositiveResponse>;
export const PostLmsCourseProgressionsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string(), user_id: z.string(), course_revision_id: z.string(), status: z.enum(["ENROLLED", "IN_PROGRESS", "COMPLETED", "DROPPED"]).nullable(), enrolled_at: z.iso.datetime().nullable(), completed_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), user: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), work_email: z.string().nullable() }), course_revision: z.strictObject({ id: z.string(), remote_id: z.string(), title: z.string().nullable(), course: z.strictObject({ id: z.string(), remote_id: z.string() }).nullable() }) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostLmsCourseProgressionsRequestBody = z.infer<typeof PostLmsCourseProgressionsRequestBody>;
export const PostLmsCourseProgressionsRequestBody = /* @__PURE__ */ z.strictObject({ user_id: z.string(), course_revision_id: z.string() });

export type PostLmsCourseProgressionsCourseProgressionIdCompleteParameterCourseProgressionId = z.infer<typeof PostLmsCourseProgressionsCourseProgressionIdCompleteParameterCourseProgressionId>;
export const PostLmsCourseProgressionsCourseProgressionIdCompleteParameterCourseProgressionId = /* @__PURE__ */ z.string();

export type PostLmsCourseProgressionsCourseProgressionIdCompletePositiveResponse = z.infer<typeof PostLmsCourseProgressionsCourseProgressionIdCompletePositiveResponse>;
export const PostLmsCourseProgressionsCourseProgressionIdCompletePositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string(), user_id: z.string(), course_revision_id: z.string(), status: z.enum(["ENROLLED", "IN_PROGRESS", "COMPLETED", "DROPPED"]).nullable(), enrolled_at: z.iso.datetime().nullable(), completed_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), user: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), work_email: z.string().nullable() }), course_revision: z.strictObject({ id: z.string(), remote_id: z.string(), title: z.string().nullable(), course: z.strictObject({ id: z.string(), remote_id: z.string() }).nullable() }) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostLmsCourseProgressionsCourseProgressionIdCompleteRequestBody = z.infer<typeof PostLmsCourseProgressionsCourseProgressionIdCompleteRequestBody>;
export const PostLmsCourseProgressionsCourseProgressionIdCompleteRequestBody = /* @__PURE__ */ z.strictObject({ completed_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).nullable(), score: z.number().int().min(0).max(100).nullable() }).partial();

export type GetLmsCoursesParameterCursor = z.infer<typeof GetLmsCoursesParameterCursor>;
export const GetLmsCoursesParameterCursor = /* @__PURE__ */ z.string();

export type GetLmsCoursesParameterPageSize = z.infer<typeof GetLmsCoursesParameterPageSize>;
export const GetLmsCoursesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetLmsCoursesParameterUpdatedAfter = z.infer<typeof GetLmsCoursesParameterUpdatedAfter>;
export const GetLmsCoursesParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetLmsCoursesParameterIncludeDeleted = z.infer<typeof GetLmsCoursesParameterIncludeDeleted>;
export const GetLmsCoursesParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetLmsCoursesParameterIgnoreUnsupportedFilters = z.infer<typeof GetLmsCoursesParameterIgnoreUnsupportedFilters>;
export const GetLmsCoursesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetLmsCoursesParameterIds = z.infer<typeof GetLmsCoursesParameterIds>;
export const GetLmsCoursesParameterIds = /* @__PURE__ */ z.string();

export type GetLmsCoursesParameterRemoteIds = z.infer<typeof GetLmsCoursesParameterRemoteIds>;
export const GetLmsCoursesParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetLmsCoursesPositiveResponse = z.infer<typeof GetLmsCoursesPositiveResponse>;
export const GetLmsCoursesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), provider_id: z.string().nullable(), origin_id: z.string().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_deleted_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_data: z.record(z.string(), z.unknown()).nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), provider: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable() }).nullable(), revisions: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), course_id: z.string().nullable(), title: z.string().nullable(), description: z.string().nullable(), remote_url: z.string().nullable(), status: z.enum(["ACTIVE", "INACTIVE"]).nullable(), remote_created_at: z.iso.datetime().nullable(), remote_deleted_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_data: z.record(z.string(), z.unknown()).nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), skill_assignments: z.array(z.strictObject({ skill: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable() }) })) })) })) }) });

export type PostLmsCoursesBulkPositiveResponse = z.infer<typeof PostLmsCoursesBulkPositiveResponse>;
export const PostLmsCoursesBulkPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ task_id: z.string() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostLmsCoursesBulkRequestBody = z.infer<typeof PostLmsCoursesBulkRequestBody>;
export const PostLmsCoursesBulkRequestBody = /* @__PURE__ */ z.strictObject({ items: z.array(z.strictObject({ origin_id: z.string(), course: z.strictObject({ type: z.literal("EXTERNAL"), title: z.string(), description: z.string().nullable().optional(), course_url: z.string(), thumbnail_url: z.string().nullable().optional(), duration: z.number().int().gt(0).nullable().optional(), languages: z.array(z.string().regex(new RegExp("^[a-z]{2,3}(-[A-Z]{2})?$"))).nullable().optional() }) })) });

export type GetLmsCoursesBulkTaskIdParameterTaskId = z.infer<typeof GetLmsCoursesBulkTaskIdParameterTaskId>;
export const GetLmsCoursesBulkTaskIdParameterTaskId = /* @__PURE__ */ z.string();

export type GetLmsCoursesBulkTaskIdPositiveResponse = z.infer<typeof GetLmsCoursesBulkTaskIdPositiveResponse>;
export const GetLmsCoursesBulkTaskIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.discriminatedUnion("status", [z.strictObject({ task_id: z.string(), created_at: z.string(), status: z.literal("PENDING"), completed_at: z.null() }), z.strictObject({ task_id: z.string(), created_at: z.string(), status: z.literal("COMPLETED"), data: z.array(z.discriminatedUnion("status", [z.strictObject({ origin_id: z.string(), status: z.literal("SUCCEEDED"), data: z.strictObject({ id: z.string() }) }), z.strictObject({ origin_id: z.string(), status: z.literal("FAILED"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS", "LMS.COURSE_UPDATE_NOT_SUPPORTED", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.string().nullable() }) })])), completed_at: z.iso.datetime() }), z.strictObject({ task_id: z.string(), created_at: z.string(), status: z.literal("FAILED"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS", "LMS.COURSE_UPDATE_NOT_SUPPORTED", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.string().nullable() }), completed_at: z.iso.datetime() })]) });

export type PostLmsCoursesCourseIdDeactivateParameterCourseId = z.infer<typeof PostLmsCoursesCourseIdDeactivateParameterCourseId>;
export const PostLmsCoursesCourseIdDeactivateParameterCourseId = /* @__PURE__ */ z.string();

export type PostLmsCoursesCourseIdDeactivatePositiveResponse = z.infer<typeof PostLmsCoursesCourseIdDeactivatePositiveResponse>;
export const PostLmsCoursesCourseIdDeactivatePositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string(), provider_id: z.string().nullable(), origin_id: z.string().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_deleted_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_data: z.record(z.string(), z.unknown()).nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), provider: z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable() }).nullable(), revisions: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), course_id: z.string().nullable(), title: z.string().nullable(), description: z.string().nullable(), remote_url: z.string().nullable(), status: z.enum(["ACTIVE", "INACTIVE"]).nullable(), remote_created_at: z.iso.datetime().nullable(), remote_deleted_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_data: z.record(z.string(), z.unknown()).nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), skill_assignments: z.array(z.strictObject({ skill: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable() }) })) })) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostLmsCoursesCourseIdDeactivateRequestBody = z.infer<typeof PostLmsCoursesCourseIdDeactivateRequestBody>;
export const PostLmsCoursesCourseIdDeactivateRequestBody = /* @__PURE__ */ z.strictObject({  }).partial();

export type GetLmsSkillsParameterCursor = z.infer<typeof GetLmsSkillsParameterCursor>;
export const GetLmsSkillsParameterCursor = /* @__PURE__ */ z.string();

export type GetLmsSkillsParameterPageSize = z.infer<typeof GetLmsSkillsParameterPageSize>;
export const GetLmsSkillsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetLmsSkillsParameterUpdatedAfter = z.infer<typeof GetLmsSkillsParameterUpdatedAfter>;
export const GetLmsSkillsParameterUpdatedAfter = /* @__PURE__ */ z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$"));

export type GetLmsSkillsParameterIncludeDeleted = z.infer<typeof GetLmsSkillsParameterIncludeDeleted>;
export const GetLmsSkillsParameterIncludeDeleted = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetLmsSkillsParameterIgnoreUnsupportedFilters = z.infer<typeof GetLmsSkillsParameterIgnoreUnsupportedFilters>;
export const GetLmsSkillsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ z.enum(["true", "false"]).default("false");

export type GetLmsSkillsParameterIds = z.infer<typeof GetLmsSkillsParameterIds>;
export const GetLmsSkillsParameterIds = /* @__PURE__ */ z.string();

export type GetLmsSkillsParameterRemoteIds = z.infer<typeof GetLmsSkillsParameterRemoteIds>;
export const GetLmsSkillsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetLmsSkillsPositiveResponse = z.infer<typeof GetLmsSkillsPositiveResponse>;
export const GetLmsSkillsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ next: z.string().nullable(), results: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), name: z.string().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_deleted_at: z.iso.datetime().nullable(), changed_at: z.iso.datetime(), remote_data: z.record(z.string(), z.unknown()).nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })) })) }) });

export type PostAiApplyCareerSitesPositiveResponse = z.infer<typeof PostAiApplyCareerSitesPositiveResponse>;
export const PostAiApplyCareerSitesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), label: z.string() }) });

export type PostAiApplyCareerSitesRequestBody = z.infer<typeof PostAiApplyCareerSitesRequestBody>;
export const PostAiApplyCareerSitesRequestBody = /* @__PURE__ */ z.strictObject({ label: z.string() });

export type GetAiApplyCareerSitesParameterCursor = z.infer<typeof GetAiApplyCareerSitesParameterCursor>;
export const GetAiApplyCareerSitesParameterCursor = /* @__PURE__ */ z.string();

export type GetAiApplyCareerSitesParameterPageSize = z.infer<typeof GetAiApplyCareerSitesParameterPageSize>;
export const GetAiApplyCareerSitesParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAiApplyCareerSitesParameterIds = z.infer<typeof GetAiApplyCareerSitesParameterIds>;
export const GetAiApplyCareerSitesParameterIds = /* @__PURE__ */ z.string();

export type GetAiApplyCareerSitesPositiveResponse = z.infer<typeof GetAiApplyCareerSitesPositiveResponse>;
export const GetAiApplyCareerSitesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ results: z.array(z.strictObject({ id: z.string(), label: z.string() })), next: z.string().nullable() }) });

export type GetAiApplyPostingsParameterCursor = z.infer<typeof GetAiApplyPostingsParameterCursor>;
export const GetAiApplyPostingsParameterCursor = /* @__PURE__ */ z.string();

export type GetAiApplyPostingsParameterPageSize = z.infer<typeof GetAiApplyPostingsParameterPageSize>;
export const GetAiApplyPostingsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAiApplyPostingsParameterIds = z.infer<typeof GetAiApplyPostingsParameterIds>;
export const GetAiApplyPostingsParameterIds = /* @__PURE__ */ z.string();

export type GetAiApplyPostingsParameterCareerSiteIds = z.infer<typeof GetAiApplyPostingsParameterCareerSiteIds>;
export const GetAiApplyPostingsParameterCareerSiteIds = /* @__PURE__ */ z.string();

export type GetAiApplyPostingsParameterJobCodes = z.infer<typeof GetAiApplyPostingsParameterJobCodes>;
export const GetAiApplyPostingsParameterJobCodes = /* @__PURE__ */ z.string();

export type GetAiApplyPostingsPositiveResponse = z.infer<typeof GetAiApplyPostingsPositiveResponse>;
export const GetAiApplyPostingsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ results: z.array(z.strictObject({ id: z.string(), career_site: z.strictObject({ id: z.string(), label: z.string() }), url: z.string(), job_code: z.string().nullable(), created_at: z.iso.datetime(), updated_at: z.iso.datetime(), archived_at: z.iso.datetime().nullable(), archived_reason: z.enum(["JOB_POSTING_TAKEN_OFFLINE", "MANUAL_ARCHIVE", "REMOVED_FROM_JOB_FEED"]).nullable(), availability: z.enum(["APPLYABLE", "PENDING", "ARCHIVED", "UNAVAILABLE"]) })), next: z.string().nullable() }) });

export type PostAiApplyPostingsPositiveResponse = z.infer<typeof PostAiApplyPostingsPositiveResponse>;
export const PostAiApplyPostingsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), career_site: z.strictObject({ id: z.string(), label: z.string() }), url: z.string(), job_code: z.string().nullable(), created_at: z.iso.datetime(), updated_at: z.iso.datetime(), archived_at: z.iso.datetime().nullable(), archived_reason: z.enum(["JOB_POSTING_TAKEN_OFFLINE", "MANUAL_ARCHIVE", "REMOVED_FROM_JOB_FEED"]).nullable(), availability: z.enum(["APPLYABLE", "PENDING", "ARCHIVED", "UNAVAILABLE"]) }) });

export type PostAiApplyPostingsRequestBody = z.infer<typeof PostAiApplyPostingsRequestBody>;
export const PostAiApplyPostingsRequestBody = /* @__PURE__ */ z.strictObject({ url: z.url().regex(new RegExp("^https?:\\/\\/")), job_code: z.string().optional(), location: z.strictObject({ country: z.enum(["AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI", "VN", "VU", "WF", "WS", "YE", "YT", "ZA", "ZM", "ZW"]), postal_code: z.string().optional() }).nullable().optional(), career_site_id: z.string() });

export type PostAiApplyPostingsPostingIdInquireParameterPostingId = z.infer<typeof PostAiApplyPostingsPostingIdInquireParameterPostingId>;
export const PostAiApplyPostingsPostingIdInquireParameterPostingId = /* @__PURE__ */ z.string();

export type PostAiApplyPostingsPostingIdInquirePositiveResponse = z.infer<typeof PostAiApplyPostingsPostingIdInquirePositiveResponse>;
export const PostAiApplyPostingsPostingIdInquirePositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ application_form: z.array(z.union([z.strictObject({ block_type: z.literal("QUESTION"), question_id: z.string(), label: z.string(), description: z.string().nullable(), required: z.boolean(), category: z.literal("EEO").nullable(), question_type: z.enum(["TEXT", "NUMBER", "BOOLEAN", "FILE", "DATE", "SINGLE_SELECT", "MULTI_SELECT"]), unified_key: z.enum(["EMAIL", "RESIDENCE_TYPE", "RESIDENCE_FULL_STRING", "RESIDENCE_COUNTRY", "RESIDENCE_CITY", "RESIDENCE_STATE", "RESIDENCE_LINE_1", "RESIDENCE_LINE_2", "RESIDENCE_ZIP_CODE", "APPLICANT_POOL_CONSENT", "TERMS_AND_CONDITIONS", "FIRST_NAME", "LAST_NAME", "FULL_NAME", "GENDER", "EXPECTED_START_DATE", "RESUME", "BIRTH_DATE", "PHONE_NUMBER_TYPE", "FULL_PHONE_NUMBER", "PHONE_COUNTRY_CODE", "PHONE_NATIONAL_NUMBER", "PHONE_EXTENSION"]).nullable(), options: z.array(z.strictObject({ id: z.string(), label: z.string(), unified_key: z.enum(["HOME", "WORK", "MAILING", "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI", "VN", "VU", "WF", "WS", "YE", "YT", "ZA", "ZM", "ZW", "MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED", "MOBILE", "LANDLINE", "SOURCE_OTHER", "SOURCE_OTHER_JOB_BOARD"]).nullable() })).nullable(), display_when: z.strictObject({ question_id: z.string(), answer_equals: z.union([z.string(), z.array(z.string()), z.number().min(-1.7976931348623157e+308), z.boolean(), z.strictObject({ name: z.string(), content_type: z.string(), data: z.unknown() })]).refine((data) => [z.string().safeParse(data).success, z.array(z.string()).safeParse(data).success, z.number().min(-1.7976931348623157e+308).safeParse(data).success, z.boolean().safeParse(data).success, z.strictObject({ name: z.string(), content_type: z.string(), data: z.unknown() }).safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" }) }).nullable() }), z.strictObject({ block_type: z.literal("SECTION"), label: z.string(), children: z.array(z.record(z.string(), z.unknown())) })])), submission_token: z.string() }) });

export type PostAiApplyPostingsPostingIdInquireRequestBody = z.infer<typeof PostAiApplyPostingsPostingIdInquireRequestBody>;
export const PostAiApplyPostingsPostingIdInquireRequestBody = /* @__PURE__ */ z.strictObject({  }).partial();

export type PostAiApplyApplyPositiveResponse = z.infer<typeof PostAiApplyApplyPositiveResponse>;
export const PostAiApplyApplyPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), posting_id: z.string(), status: z.string(), created_at: z.iso.datetime(), updated_at: z.iso.datetime() }) });

export type PostAiApplyApplyRequestBody = z.infer<typeof PostAiApplyApplyRequestBody>;
export const PostAiApplyApplyRequestBody = /* @__PURE__ */ z.strictObject({ submission_token: z.string(), candidate_email: z.email(), query_params: z.record(z.string(), z.string()).optional(), screening_question_answers: z.array(z.strictObject({ question_id: z.string(), answer: z.union([z.string(), z.array(z.string()), z.number().min(-1.7976931348623157e+308), z.boolean(), z.strictObject({ name: z.string(), content_type: z.string(), data: z.string() })]).refine((data) => [z.string().safeParse(data).success, z.array(z.string()).safeParse(data).success, z.number().min(-1.7976931348623157e+308).safeParse(data).success, z.boolean().safeParse(data).success, z.strictObject({ name: z.string(), content_type: z.string(), data: z.string() }).safeParse(data).success].filter(Boolean).length === 1, { message: "oneOf" }) })), additional_clicks: z.number().int().min(0).max(30).optional(), additional_clicks_scatter_duration: z.number().int().min(1).optional() });

export type GetAiApplyApplicationsParameterCursor = z.infer<typeof GetAiApplyApplicationsParameterCursor>;
export const GetAiApplyApplicationsParameterCursor = /* @__PURE__ */ z.string();

export type GetAiApplyApplicationsParameterPageSize = z.infer<typeof GetAiApplyApplicationsParameterPageSize>;
export const GetAiApplyApplicationsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAiApplyApplicationsParameterIds = z.infer<typeof GetAiApplyApplicationsParameterIds>;
export const GetAiApplyApplicationsParameterIds = /* @__PURE__ */ z.string();

export type GetAiApplyApplicationsParameterJobPostingIds = z.infer<typeof GetAiApplyApplicationsParameterJobPostingIds>;
export const GetAiApplyApplicationsParameterJobPostingIds = /* @__PURE__ */ z.string();

export type GetAiApplyApplicationsPositiveResponse = z.infer<typeof GetAiApplyApplicationsPositiveResponse>;
export const GetAiApplyApplicationsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ results: z.array(z.strictObject({ id: z.string(), job_posting_id: z.string(), status: z.enum(["SUBMITTED", "DUPLICATE", "PENDING", "FAILED"]), created_at: z.iso.datetime(), updated_at: z.iso.datetime() })), next: z.string().nullable() }) });

export type GetAiApplyUnifiedApiJobsParameterCursor = z.infer<typeof GetAiApplyUnifiedApiJobsParameterCursor>;
export const GetAiApplyUnifiedApiJobsParameterCursor = /* @__PURE__ */ z.string();

export type GetAiApplyUnifiedApiJobsParameterPageSize = z.infer<typeof GetAiApplyUnifiedApiJobsParameterPageSize>;
export const GetAiApplyUnifiedApiJobsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(5).default(5);

export type GetAiApplyUnifiedApiJobsParameterIds = z.infer<typeof GetAiApplyUnifiedApiJobsParameterIds>;
export const GetAiApplyUnifiedApiJobsParameterIds = /* @__PURE__ */ z.string();

export type GetAiApplyUnifiedApiJobsParameterRemoteIds = z.infer<typeof GetAiApplyUnifiedApiJobsParameterRemoteIds>;
export const GetAiApplyUnifiedApiJobsParameterRemoteIds = /* @__PURE__ */ z.string();

export type GetAiApplyUnifiedApiJobsParameterJobCodes = z.infer<typeof GetAiApplyUnifiedApiJobsParameterJobCodes>;
export const GetAiApplyUnifiedApiJobsParameterJobCodes = /* @__PURE__ */ z.string();

export type GetAiApplyUnifiedApiJobsParameterCareerSiteIds = z.infer<typeof GetAiApplyUnifiedApiJobsParameterCareerSiteIds>;
export const GetAiApplyUnifiedApiJobsParameterCareerSiteIds = /* @__PURE__ */ z.string();

export type GetAiApplyUnifiedApiJobsPositiveResponse = z.infer<typeof GetAiApplyUnifiedApiJobsPositiveResponse>;
export const GetAiApplyUnifiedApiJobsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ results: z.array(z.strictObject({ id: z.string(), remote_id: z.string(), name: z.string().nullable(), job_code: z.string().nullable(), description: z.string().nullable(), confidential: z.boolean().nullable(), weekly_hours: z.number().min(-1.7976931348623157e+308).nullable(), category: z.string().nullable(), department: z.string().nullable(), post_url: z.string().nullable(), experience_level: z.string().nullable(), salary_amount: z.number().min(-1.7976931348623157e+308).nullable(), salary_amount_from: z.number().min(-1.7976931348623157e+308).nullable(), salary_amount_to: z.number().min(-1.7976931348623157e+308).nullable(), salary_currency: z.string().nullable(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.record(z.string(), z.unknown())), opened_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).nullable(), closed_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).nullable(), remote_created_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).nullable(), remote_updated_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).nullable(), contact_id: z.string().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")), remote_deleted_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).nullable(), remote_url: z.string().nullable(), stages: z.array(z.record(z.string(), z.unknown())), screening_questions: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable(), title: z.string().nullable(), description: z.string().nullable(), format: z.union([z.strictObject({ display_type: z.enum(["SINGLE_LINE", "MULTI_LINE", "EMAIL", "URL"]).nullable().optional(), max_length: z.number().int().nullable().optional(), type: z.literal("TEXT") }), z.strictObject({ display_type: z.enum(["SLIDER", "FIELD"]).default("FIELD").nullable().default("FIELD"), max: z.number().min(-1.7976931348623157e+308).nullable().optional(), min: z.number().min(-1.7976931348623157e+308).nullable().optional(), type: z.literal("NUMBER") }), z.strictObject({ accepted_mime_types: z.array(z.string()).nullable().optional(), max_file_size_bytes: z.number().int().nullable().optional(), type: z.literal("FILE") }), z.strictObject({ display_type: z.enum(["DROPDOWN", "RADIO"]).nullable().optional(), options: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable().optional(), name: z.string() })), type: z.literal("SINGLE_SELECT") }), z.strictObject({ type: z.literal("BOOLEAN") }), z.strictObject({ type: z.literal("DATE") }), z.strictObject({ options: z.array(z.strictObject({ id: z.string(), remote_id: z.string().nullable().optional(), name: z.string() })), type: z.literal("MULTI_SELECT") }), z.strictObject({ type: z.literal("INFORMATION") }), z.strictObject({ raw_question: z.unknown().optional(), type: z.literal("UNKNOWN") }), z.null()]).optional(), category: z.literal("EEO").nullable(), index: z.number().int().nullable().optional(), required: z.boolean().nullable(), precondition_question_id: z.string().nullable().optional(), precondition_options: z.union([z.array(z.string()), z.array(z.boolean()), z.null()]).default(null) })).nullable(), job_postings: z.array(z.record(z.string(), z.unknown())), hiring_team: z.array(z.record(z.string(), z.unknown())), employment_type: z.union([z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "SEASONAL", "INTERNSHIP"]), z.string(), z.null()]).optional(), status: z.union([z.enum(["OPEN", "CLOSED", "DRAFT", "ARCHIVED"]), z.string(), z.null()]).optional(), visibility: z.string().nullable(), remote_work_status: z.string().nullable(), salary_period: z.string().nullable(), location: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional() })), next: z.string().nullable() }) });

export type PostAiApplyUnifiedApiJobsJobIdApplicationsParameterJobId = z.infer<typeof PostAiApplyUnifiedApiJobsJobIdApplicationsParameterJobId>;
export const PostAiApplyUnifiedApiJobsJobIdApplicationsParameterJobId = /* @__PURE__ */ z.string();

export type PostAiApplyUnifiedApiJobsJobIdApplicationsPositiveResponse = z.infer<typeof PostAiApplyUnifiedApiJobsJobIdApplicationsPositiveResponse>;
export const PostAiApplyUnifiedApiJobsJobIdApplicationsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), remote_id: z.string().nullable(), outcome: z.enum(["PENDING", "HIRED", "DECLINED"]).nullable(), rejection_reason_name: z.string().nullable(), rejected_at: z.iso.datetime().nullable(), current_stage_id: z.string().nullable(), job_id: z.string().nullable(), candidate_id: z.string().nullable(), screening_question_answers: z.array(z.union([z.strictObject({ answer: z.strictObject({ content: z.string().nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("TEXT") }) }), z.strictObject({ answer: z.strictObject({ choice: z.string().nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("SINGLE_SELECT") }) }), z.strictObject({ answer: z.strictObject({ choices: z.array(z.string()).default([]) }).partial(), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("MULTI_SELECT") }) }), z.strictObject({ answer: z.strictObject({ checked: z.boolean().nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("BOOLEAN") }) }), z.strictObject({ answer: z.strictObject({ number: z.number().min(-1.7976931348623157e+308).nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("NUMBER") }) }), z.strictObject({ answer: z.strictObject({ date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).nullable() }), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("DATE") }) }), z.strictObject({ answer: z.strictObject({ raw: z.null() }).partial(), question: z.strictObject({ remote_id: z.string().nullable(), title: z.string(), type: z.literal("UNKNOWN") }) })])).default([]).nullable().default([]), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_url: z.url().nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), current_stage: z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string().nullable(), index: z.number().int().nullable() }).nullable(), job: z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string() }).nullable(), candidate: z.strictObject({ id: z.string(), remote_id: z.string(), first_name: z.string().nullable(), last_name: z.string().nullable(), company: z.string().nullable(), title: z.string().nullable(), confidential: z.boolean().nullable(), source: z.string().nullable(), phone_numbers: z.array(z.strictObject({ phone_number: z.string(), type: z.string().nullable().optional() })).default([]).nullable().default([]), email_addresses: z.array(z.strictObject({ email_address: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable().optional(), type: z.string().nullable() })).default([]).nullable().default([]), social_media: z.array(z.strictObject({ link: z.string().nullable(), type: z.string().nullable(), username: z.string().nullable() }).partial()).default([]).nullable().default([]), location: z.strictObject({ city: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable(), state: z.string().nullable(), street_1: z.string().nullable(), street_2: z.string().nullable(), zip_code: z.string().nullable() }).partial().nullable().optional(), custom_fields: z.record(z.string(), z.unknown()).nullable(), integration_fields: z.array(z.strictObject({ id: z.string(), key: z.string(), type: z.enum(["DEFAULT", "CUSTOM"]), value: z.null().optional(), label: z.string().nullable() })), remote_url: z.url().nullable(), remote_created_at: z.iso.datetime().nullable(), remote_updated_at: z.iso.datetime().nullable(), remote_data: z.record(z.string(), z.unknown()).nullable(), changed_at: z.iso.datetime(), remote_deleted_at: z.iso.datetime().nullable(), tags: z.array(z.strictObject({ id: z.string(), name: z.string().nullable(), remote_id: z.string().nullable() })) }).nullable() }) });

export type PostAiApplyUnifiedApiJobsJobIdApplicationsRequestBody = z.infer<typeof PostAiApplyUnifiedApiJobsJobIdApplicationsRequestBody>;
export const PostAiApplyUnifiedApiJobsJobIdApplicationsRequestBody = /* @__PURE__ */ z.strictObject({ stage_id: z.string().optional(), candidate: z.strictObject({ first_name: z.string(), last_name: z.string(), email_address: z.email(), additional_email_addresses: z.array(z.strictObject({ type: z.enum(["PERSONAL", "WORK", "OTHER"]), email_address: z.email() })).optional(), company: z.string().optional(), title: z.string().optional(), phone_number: z.string().optional(), additional_phone_numbers: z.array(z.strictObject({ type: z.enum(["PERSONAL", "WORK", "OTHER"]), phone_number: z.string() })).optional(), location: z.strictObject({ city: z.string().optional(), country: z.string().regex(new RegExp("^[A-Z]{2}$")), state: z.string().optional(), street_1: z.string().optional(), zip_code: z.string().optional() }).optional(), gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(), availability_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), salary_expectations: z.strictObject({ period: z.enum(["MONTH", "YEAR"]), amount: z.number().min(-1.7976931348623157e+308) }).optional(), social_links: z.array(z.strictObject({ url: z.url() })).default([]) }), attachments: z.array(z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional(), type: z.enum(["CV", "COVER_LETTER", "OTHER"]) })).default([]), source: z.strictObject({ name: z.string(), unified_key: z.string(), id: z.string() }).partial().optional(), sourced_by: z.strictObject({ user_id: z.string() }).optional(), gdpr_consent: z.strictObject({ expires_at: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), given: z.boolean() }).partial().optional(), remote_fields: z.strictObject({ successfactors: z.strictObject({ Candidate: z.record(z.string(), z.unknown()), JobApplication: z.record(z.string(), z.unknown()), copyJobApplicationAttachments: z.boolean(), update_existing_candidate: z.boolean().nullable() }).partial(), personio: z.strictObject({ application: z.record(z.string(), z.unknown()) }).partial(), talentsoft: z.strictObject({ applicant: z.record(z.string(), z.unknown()), application: z.record(z.string(), z.unknown()) }).partial(), teamtailor: z.strictObject({ candidate: z.record(z.string(), z.unknown()), application: z.strictObject({ attributes: z.record(z.string(), z.unknown()) }).partial() }).partial(), greenhouse: z.strictObject({ candidate: z.record(z.string(), z.unknown()), application: z.record(z.string(), z.unknown()) }).partial(), lever: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), workable: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), workday: z.strictObject({ Candidate_Data: z.strictObject({ Name_Detail_Data: z.strictObject({ Middle_Name: z.string(), Social_Suffix_Reference: z.strictObject({ Predefined_Name_Component_ID: z.string() }) }).partial(), Language_Reference: z.strictObject({ WID: z.string() }), Job_Application_Data: z.strictObject({ Job_Applied_To_Data: z.strictObject({ Global_Personal_Information_Data: z.strictObject({ Date_of_Birth: z.string() }).partial() }).partial(), Resume_Data: z.strictObject({ Education_Data: z.array(z.strictObject({ School_Name: z.string(), First_Year_Attended: z.number().min(-1.7976931348623157e+308), Last_Year_Attended: z.number().min(-1.7976931348623157e+308), Field_of_Study_Reference: z.strictObject({ WID: z.string() }), Degree_Reference: z.strictObject({ WID: z.string() }), Grade_Average: z.string() }).partial()), Skill_Data: z.array(z.strictObject({ Skill_Name: z.string() }).partial()), Language_Data: z.array(z.strictObject({ Language_Reference: z.strictObject({ WID: z.string() }).partial(), Language: z.strictObject({ Native: z.boolean().optional(), Language_Ability: z.array(z.strictObject({ Language_Ability_Data: z.strictObject({ Language_Proficiency_Reference: z.strictObject({ WID: z.string() }), Language_Ability_Type_Reference: z.strictObject({ WID: z.string() }) }).partial() }).partial()) }) }).partial()), Experience_Data: z.array(z.strictObject({ Company_Name: z.string(), Title: z.string(), Location: z.string().optional(), Start_Date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), End_Date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")).optional(), Currently_Work_Here: z.boolean().optional(), Description: z.string().optional() })) }).partial() }).partial(), Contact_Data: z.strictObject({ Location_Data: z.strictObject({ Address_Line_1: z.string(), Address_Line_2: z.string(), Region_Subdivision_1: z.string(), Country_Region_Reference: z.strictObject({ Country_Region_ID: z.string() }), Country_City_Reference: z.strictObject({ WID: z.string() }) }).partial() }).partial(), Worker_Reference: z.strictObject({ WID: z.string(), Employee_ID: z.string() }).partial() }).partial(), Override_Source_Reference_WID: z.string() }).partial(), zohorecruit: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), bullhorn: z.strictObject({ candidate: z.record(z.string(), z.unknown()), job_submission: z.record(z.string(), z.unknown()) }).partial(), smartrecruiters: z.strictObject({ candidate_with_questions: z.record(z.string(), z.unknown()), candidate_without_questions: z.record(z.string(), z.unknown()), candidate: z.record(z.string(), z.unknown()), consent_decisions: z.strictObject({ SINGLE: z.boolean(), SMART_RECRUIT: z.boolean(), SMART_CRM: z.boolean(), SMART_MESSAGE_SMS: z.boolean(), SMART_MESSAGE_WHATSAPP: z.boolean() }).partial() }).partial(), talentadore: z.strictObject({ applications: z.record(z.string(), z.unknown()) }).partial(), guidecom: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), dvinci: z.strictObject({ application: z.record(z.string(), z.unknown()), candidate: z.record(z.string(), z.unknown()) }).partial(), hrworks: z.strictObject({ jobApplication: z.record(z.string(), z.unknown()) }).partial(), jobylon: z.strictObject({ application: z.strictObject({ message: z.string() }).partial() }).partial(), avature: z.strictObject({ workflow: z.strictObject({ step: z.strictObject({ id: z.number().int() }) }).partial() }).partial(), recruitee: z.strictObject({ candidate: z.strictObject({ cover_letter_text: z.string() }).partial() }).partial(), rexx: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), umantis: z.strictObject({ person: z.record(z.string(), z.unknown()) }).partial(), piloga: z.strictObject({ candidate: z.strictObject({ street: z.string() }).partial() }).partial(), pinpoint: z.strictObject({ candidate: z.record(z.string(), z.unknown()) }).partial(), covetorest: z.strictObject({ candidate: z.strictObject({ mandant: z.number().min(-1.7976931348623157e+308) }).partial() }).partial() }).partial().and(z.strictObject({ greenhouse: z.strictObject({ post_headers: z.strictObject({ "On-Behalf-Of": z.string().nullable() }).partial() }).partial(), workable: z.strictObject({ on_behalf_of_user_remote_id: z.string() }).partial() }).partial()).optional(), screening_question_answers: z.array(z.strictObject({ question_id: z.string(), answer: z.union([z.string(), z.boolean(), z.number().min(-1.7976931348623157e+308), z.array(z.string()), z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), z.strictObject({ name: z.string(), content_type: z.string().regex(new RegExp("^[\\w.-]+\\/[\\w.-]+$")).optional(), data_url: z.url().optional(), data: z.string().optional() })]) })).optional(), query_params: z.record(z.string(), z.string()).optional() });

export type GetAiApplyJobFeedsParameterCursor = z.infer<typeof GetAiApplyJobFeedsParameterCursor>;
export const GetAiApplyJobFeedsParameterCursor = /* @__PURE__ */ z.string();

export type GetAiApplyJobFeedsParameterPageSize = z.infer<typeof GetAiApplyJobFeedsParameterPageSize>;
export const GetAiApplyJobFeedsParameterPageSize = /* @__PURE__ */ z.number().int().min(1).max(250).default(100);

export type GetAiApplyJobFeedsParameterIds = z.infer<typeof GetAiApplyJobFeedsParameterIds>;
export const GetAiApplyJobFeedsParameterIds = /* @__PURE__ */ z.string();

export type GetAiApplyJobFeedsPositiveResponse = z.infer<typeof GetAiApplyJobFeedsPositiveResponse>;
export const GetAiApplyJobFeedsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ results: z.array(z.strictObject({ id: z.string(), label: z.string() })), next: z.string().nullable() }) });

export type PostAiApplyJobFeedsPositiveResponse = z.infer<typeof PostAiApplyJobFeedsPositiveResponse>;
export const PostAiApplyJobFeedsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ id: z.string(), label: z.string() }) });

export type PostAiApplyJobFeedsRequestBody = z.infer<typeof PostAiApplyJobFeedsRequestBody>;
export const PostAiApplyJobFeedsRequestBody = /* @__PURE__ */ z.strictObject({ label: z.string().min(1) });

export type PostConnectCreateLinkPositiveResponse = z.infer<typeof PostConnectCreateLinkPositiveResponse>;
export const PostConnectCreateLinkPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ link: z.url() }) });

export type PostConnectCreateLinkRequestBody = z.infer<typeof PostConnectCreateLinkRequestBody>;
export const PostConnectCreateLinkRequestBody = /* @__PURE__ */ z.strictObject({ end_user_email: z.email(), end_user_organization_name: z.string().min(1), end_user_origin_id: z.string().min(1).nullable().optional(), remote_environment: z.string().nullable().optional(), integration_category: z.enum(["HRIS", "ATS", "ASSESSMENT", "LMS"]).default("HRIS"), integration_tool: z.enum(["workday", "successfactors", "smartrecruiters", "factorial", "oraclerecruiting", "lever", "icims", "cornerstonetalentlink", "recruitee", "recruiterflow", "greenhouse", "greenhousejobboard", "teamtailor", "teamtailorjobboards", "ashby", "talentsoft", "talentsoftcustomer", "concludis", "talention", "piloga", "onlyfy", "personio", "ukgpro", "ukgready", "adpworkforcenow", "taleo", "rexx", "afas", "bamboohr", "bullhorn", "bullhornlogin", "workable", "jobvite", "fountain", "softgarden", "softgardenpartner", "pinpoint", "welcometothejungle", "dvinci", "dvinciadmin", "join", "sagehr", "traffit", "erecruiter", "abacusumantis", "umantis", "jobylon", "taleez", "hrworks", "otys", "zohorecruit", "ceipal", "eploy", "jobdiva", "careerplug", "perview", "eightfold", "paylocity", "paycor", "avature", "apploi", "phenom", "paradox", "heyrecruit", "recruhr", "recruitcrm", "jazzhr", "bite", "brassring", "homerun", "mysolution", "carerix", "hroffice", "talentclue", "inrecruiting", "ubeeo", "connexys", "hr4you", "cornerstoneondemand", "zvooverecruit", "odoo", "comeet", "compleet", "compleetpitcher", "gem", "laura", "covetorest", "coveto", "mercury", "crelate", "manatal", "avionte", "mhmhr", "asymbl", "breezyhr", "flatchr", "dayforce", "digitalrecruiters", "applicantstack", "reachmee", "talentadore", "sandbox", "guidecom", "spott", "loxo", "kula", "workdaycustomreport", "workdaycustomreportsftp", "ukgprowfm", "payfitcustomer", "payfitpartner", "payfit", "employmenthero", "fourth", "kenjo", "heavenhr", "hibob", "cezannehr", "entraid", "azuread", "googleworkspace", "nmbrs", "deel", "remotecom", "iriscascade", "okta", "sagepeople", "humaans", "eurecia", "oraclehcm", "officient", "sesamehr", "charliehr", "abacus", "zohopeople", "gusto", "breathehr", "catalystone", "mirus", "alexishr", "simployer", "peple", "youserve", "hansalog", "lattice", "latticetalent", "hoorayhr", "trinet", "trinetpeo", "namely", "paycom", "insperity", "paychex", "rippling", "sapling", "peoplehr", "lucca", "zelt", "planday", "boondmanager", "haileyhr", "silae", "oysterhr", "kiwihr", "square", "perbilityhelix", "leapsome", "loket", "workforcecom", "peoplefirst", "sdworx", "itrent", "absenceio", "a3innuvanomina", "scim", "datevlauds", "datevhr", "datev", "datevlug", "sympa", "youforce", "nibelis", "peoplexd", "sftp", "sftpfetch", "360learning", "talentlms", "udemy", "linkedinlearning", "moodle"]).nullable().optional(), language: z.enum(["en", "de", "fr", "it", "es"]).default("en").nullable().default("en"), scope_config_id: z.string().nullable().optional(), enable_filtering: z.boolean().default(false), enable_field_mapping: z.boolean().default(false), link_type: z.enum(["EMBEDDED", "MAGIC_LINK"]).default("EMBEDDED") });

export type GetConnectIntegrationByTokenTokenParameterToken = z.infer<typeof GetConnectIntegrationByTokenTokenParameterToken>;
export const GetConnectIntegrationByTokenTokenParameterToken = /* @__PURE__ */ z.string();

export type GetConnectIntegrationByTokenTokenPositiveResponse = z.infer<typeof GetConnectIntegrationByTokenTokenPositiveResponse>;
export const GetConnectIntegrationByTokenTokenPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ tool: z.string(), id: z.string(), end_user_origin_id: z.string().nullable(), end_user_organization_name: z.string(), end_user_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable(), setup_status: z.enum(["INCOMPLETE", "FINAL_SYNC_PENDING", "COMPLETED"]) }) });

export type PostConnectActivateIntegrationPositiveResponse = z.infer<typeof PostConnectActivateIntegrationPositiveResponse>;
export const PostConnectActivateIntegrationPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ tool: z.string(), id: z.string(), end_user_origin_id: z.string().nullable(), end_user_organization_name: z.string(), end_user_email: z.string().regex(new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$")).nullable(), setup_status: z.enum(["INCOMPLETE", "FINAL_SYNC_PENDING", "COMPLETED"]) }) });

export type PostConnectActivateIntegrationRequestBody = z.infer<typeof PostConnectActivateIntegrationRequestBody>;
export const PostConnectActivateIntegrationRequestBody = /* @__PURE__ */ z.strictObject({ token: z.string() });

export type GetCustomDatevSystemInformationPositiveResponse = z.infer<typeof GetCustomDatevSystemInformationPositiveResponse>;
export const GetCustomDatevSystemInformationPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ consultant_number: z.number().min(1000).max(9999999), client_number: z.number().min(1).max(99999), target_system: z.enum(["LODAS", "LuG"]) }) });

export type PostCustomDatevPassthroughPositiveResponse = z.infer<typeof PostCustomDatevPassthroughPositiveResponse>;
export const PostCustomDatevPassthroughPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostCustomDatevPassthroughRequestBody = z.infer<typeof PostCustomDatevPassthroughRequestBody>;
export const PostCustomDatevPassthroughRequestBody = /* @__PURE__ */ z.strictObject({ file_content: z.string().min(1), accounting_month: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), target_system: z.enum(["LODAS", "LuG"]), file_type: z.enum(["STAMMDATEN", "BEWEGUNGSDATEN"]), file_name: z.string() });

export type GetCustomDatevCheckEauPermissionPositiveResponse = z.infer<typeof GetCustomDatevCheckEauPermissionPositiveResponse>;
export const GetCustomDatevCheckEauPermissionPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ ready: z.boolean(), error: z.string().optional() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type GetCustomDatevEauRequestsEauIdParameterEauId = z.infer<typeof GetCustomDatevEauRequestsEauIdParameterEauId>;
export const GetCustomDatevEauRequestsEauIdParameterEauId = /* @__PURE__ */ z.string();

export type GetCustomDatevEauRequestsEauIdPositiveResponse = z.infer<typeof GetCustomDatevEauRequestsEauIdPositiveResponse>;
export const GetCustomDatevEauRequestsEauIdPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ raw: z.strictObject({ source: z.string(), start_work_incapacity: z.string(), collaboration_identifier: z.string().optional(), feedbacks_from_health_insurance: z.array(z.strictObject({ guid: z.string(), contact_person: z.strictObject({ gender_contact_person: z.enum(["M", "F", "X", "D"]).nullable().optional(), name: z.string(), telephone: z.string(), fax: z.string().nullable(), email: z.string().nullable(), name1_health_insurance: z.string(), name2_health_insurance: z.string().nullable().optional(), name3_health_insurance: z.string().nullable().optional(), postal_code: z.string(), city: z.string(), street: z.string().nullable(), house_number: z.string().nullable() }).nullable(), incapacity_for_work: z.strictObject({ start_work_incapacity_employer: z.string(), start_work_incapacity_au: z.string().nullable(), end_work_incapacity_au: z.string().nullable(), actual_end_work_incapacity_au: z.string().nullable().optional(), date_of_diagnosis: z.string().nullable(), flag_current_work_incapacity: z.number().min(-1.7976931348623157e+308).nullable(), accident_at_work: z.boolean(), assignment_accident_insurance_doctor: z.boolean(), other_accident: z.boolean(), start_hospitalisation: z.string().nullable().optional(), end_hospitalisation: z.string().nullable().optional(), initial_certificate: z.boolean(), automatic_feedback_until: z.string().nullable() }), error_block_list: z.array(z.strictObject({ origin: z.string().nullable(), error_number: z.string().nullable(), error_text: z.string().nullable(), error_value: z.string().nullable() })).nullable() })) }) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type GetCustomDatevCheckDocumentPermissionPositiveResponse = z.infer<typeof GetCustomDatevCheckDocumentPermissionPositiveResponse>;
export const GetCustomDatevCheckDocumentPermissionPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.union([z.strictObject({ ready: z.boolean(), documents_granted: z.array(z.string()) }), z.strictObject({ ready: z.boolean(), error: z.string() })]), warnings: z.array(z.strictObject({ message: z.string() })) });

export type GetCustomDatevAvailableDocumentsParameterPeriod = z.infer<typeof GetCustomDatevAvailableDocumentsParameterPeriod>;
export const GetCustomDatevAvailableDocumentsParameterPeriod = /* @__PURE__ */ z.string();

export type GetCustomDatevAvailableDocumentsPositiveResponse = z.infer<typeof GetCustomDatevAvailableDocumentsPositiveResponse>;
export const GetCustomDatevAvailableDocumentsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ results: z.array(z.strictObject({ document_type: z.string(), available_for_employees: z.array(z.strictObject({ id: z.string().nullable(), remote_id: z.string() })), is_company_document: z.boolean() })) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostCustomDatevDownloadDocumentPositiveResponse = z.infer<typeof PostCustomDatevDownloadDocumentPositiveResponse>;
export const PostCustomDatevDownloadDocumentPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ data_url: z.url(), file_name: z.string(), content_type: z.string() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostCustomDatevDownloadDocumentRequestBody = z.infer<typeof PostCustomDatevDownloadDocumentRequestBody>;
export const PostCustomDatevDownloadDocumentRequestBody = /* @__PURE__ */ z.strictObject({ accounting_month: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), document_type: z.enum(["AANB", "ABEG", "BUBE", "DAWE", "KBNW", "KOST", "KOTR", "LKTO", "LOBN", "LJOE", "LOJE", "LOJO", "LOPE", "LOPN", "LOPS", "LORE", "LOWE", "LSTA", "LSTB", "LSTE", "PDAT", "PFAN", "PRZA", "SBNW", "SVNW", "WEAN", "ZABR", "ZAKF", "ZAUW"]), employee_id: z.string().nullable() });

export type PostCustomDatevEmployeesEmployeeIdDownloadDocumentParameterEmployeeId = z.infer<typeof PostCustomDatevEmployeesEmployeeIdDownloadDocumentParameterEmployeeId>;
export const PostCustomDatevEmployeesEmployeeIdDownloadDocumentParameterEmployeeId = /* @__PURE__ */ z.string().nullable();

export type PostCustomDatevEmployeesEmployeeIdDownloadDocumentPositiveResponse = z.infer<typeof PostCustomDatevEmployeesEmployeeIdDownloadDocumentPositiveResponse>;
export const PostCustomDatevEmployeesEmployeeIdDownloadDocumentPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ data_url: z.url(), file_name: z.string(), content_type: z.string() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostCustomDatevEmployeesEmployeeIdDownloadDocumentRequestBody = z.infer<typeof PostCustomDatevEmployeesEmployeeIdDownloadDocumentRequestBody>;
export const PostCustomDatevEmployeesEmployeeIdDownloadDocumentRequestBody = /* @__PURE__ */ z.strictObject({ accounting_month: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), document_type: z.enum(["AANB", "ABEG", "BUBE", "DAWE", "KBNW", "KOST", "KOTR", "LKTO", "LOBN", "LJOE", "LOJE", "LOJO", "LOPE", "LOPN", "LOPS", "LORE", "LOWE", "LSTA", "LSTB", "LSTE", "PDAT", "PFAN", "PRZA", "SBNW", "SVNW", "WEAN", "ZABR", "ZAKF", "ZAUW"]) });

export type PostCustomDatevEmployeesEmployeeIdEauRequestsParameterEmployeeId = z.infer<typeof PostCustomDatevEmployeesEmployeeIdEauRequestsParameterEmployeeId>;
export const PostCustomDatevEmployeesEmployeeIdEauRequestsParameterEmployeeId = /* @__PURE__ */ z.string();

export type PostCustomDatevEmployeesEmployeeIdEauRequestsPositiveResponse = z.infer<typeof PostCustomDatevEmployeesEmployeeIdEauRequestsPositiveResponse>;
export const PostCustomDatevEmployeesEmployeeIdEauRequestsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ eau_id: z.string() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostCustomDatevEmployeesEmployeeIdEauRequestsRequestBody = z.infer<typeof PostCustomDatevEmployeesEmployeeIdEauRequestsRequestBody>;
export const PostCustomDatevEmployeesEmployeeIdEauRequestsRequestBody = /* @__PURE__ */ z.strictObject({ start_work_incapacity: z.string().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}$")), notification: z.strictObject({ email: z.string().regex(new RegExp("^[\\w!#$%&'*+/=?^`{|}~-]+(?:\\.[\\w!#$%&'*+/=?^`{|}~-]+)*@(?:[\\w-]+\\.)+[\\w-]{2,}$")) }).optional(), contact_person: z.strictObject({ gender: z.enum(["M", "W", "X", "D"]), name: z.string().min(0).max(30), telephone: z.string().min(0).max(20).regex(new RegExp("([\\d+])[\\d ()/-]+")), fax: z.string().min(0).max(20).regex(new RegExp("([\\d+])[\\d ()/-]+")), email: z.string().min(0).max(70).regex(new RegExp("^(?=.{1,64}@)[\\w-]+(\\.[\\w-]+)*@[^-][\\dA-Za-z-]+(\\.[\\dA-Za-z-]+)*(\\.[A-Za-z]{2,})$")), company_name: z.string().min(0).max(90), postal_code: z.string().min(0).max(10).regex(new RegExp("[\\dA-Za-z]*")), city: z.string().min(0).max(34), street: z.string().min(0).max(33), house_number: z.string().min(0).max(9) }).optional() });

export type PutCustomDatevEmployeesEmployeeIdPreparePayrollParameterEmployeeId = z.infer<typeof PutCustomDatevEmployeesEmployeeIdPreparePayrollParameterEmployeeId>;
export const PutCustomDatevEmployeesEmployeeIdPreparePayrollParameterEmployeeId = /* @__PURE__ */ z.string();

export type PutCustomDatevEmployeesEmployeeIdPreparePayrollPositiveResponse = z.infer<typeof PutCustomDatevEmployeesEmployeeIdPreparePayrollPositiveResponse>;
export const PutCustomDatevEmployeesEmployeeIdPreparePayrollPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PutCustomDatevEmployeesEmployeeIdPreparePayrollRequestBody = z.infer<typeof PutCustomDatevEmployeesEmployeeIdPreparePayrollRequestBody>;
export const PutCustomDatevEmployeesEmployeeIdPreparePayrollRequestBody = /* @__PURE__ */ z.strictObject({ payroll_run: z.strictObject({ date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")) }), hourly_payments: z.array(z.strictObject({ hours: z.number().min(-1.7976931348623157e+308), lohnart: z.number().min(-1.7976931348623157e+308) })), fixed_payments: z.array(z.strictObject({ amount: z.number().min(-1.7976931348623157e+308), lohnart: z.number().min(-1.7976931348623157e+308) })), custom_lodas: z.array(z.strictObject({ amount: z.number().min(-1.7976931348623157e+308), lohnart: z.number().min(-1.7976931348623157e+308), bearbeitungsschluessel: z.number().min(-1.7976931348623157e+308) })).default([]) });

export type PutCustomDatevEmployeesEmployeeIdCompensationsParameterEmployeeId = z.infer<typeof PutCustomDatevEmployeesEmployeeIdCompensationsParameterEmployeeId>;
export const PutCustomDatevEmployeesEmployeeIdCompensationsParameterEmployeeId = /* @__PURE__ */ z.string();

export type PutCustomDatevEmployeesEmployeeIdCompensationsPositiveResponse = z.infer<typeof PutCustomDatevEmployeesEmployeeIdCompensationsPositiveResponse>;
export const PutCustomDatevEmployeesEmployeeIdCompensationsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PutCustomDatevEmployeesEmployeeIdCompensationsRequestBody = z.infer<typeof PutCustomDatevEmployeesEmployeeIdCompensationsRequestBody>;
export const PutCustomDatevEmployeesEmployeeIdCompensationsRequestBody = /* @__PURE__ */ z.strictObject({ effective_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), compensations: z.array(z.strictObject({ amount: z.number().min(-1.7976931348623157e+308), currency: z.literal("EUR"), period: z.enum(["HOUR", "MONTH"]), lohnart: z.number().int().min(1).max(9999).optional() })) });

export type GetCustomDatevCheckWritePermissionPositiveResponse = z.infer<typeof GetCustomDatevCheckWritePermissionPositiveResponse>;
export const GetCustomDatevCheckWritePermissionPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ ready: z.boolean(), error: z.string().optional() }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type GetCustomDatevDataPushesPositiveResponse = z.infer<typeof GetCustomDatevDataPushesPositiveResponse>;
export const GetCustomDatevDataPushesPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ data_pushes: z.array(z.strictObject({ id: z.string(), type: z.enum(["GENERAL", "PAYROLL"]), created_at: z.iso.datetime(), upload_jobs: z.array(z.strictObject({ id: z.string(), file_name: z.string(), state: z.enum(["FAILED", "UPLOADED", "IMPORTED", "CORRUPTED", "DELETED", "AUTO_DELETED"]), file: z.string() })) })) }) });

export type PostCustomDatevPushDataGeneralPositiveResponse = z.infer<typeof PostCustomDatevPushDataGeneralPositiveResponse>;
export const PostCustomDatevPushDataGeneralPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ files: z.array(z.strictObject({ name: z.string(), content: z.string() })) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostCustomDatevPushDataGeneralRequestBody = z.infer<typeof PostCustomDatevPushDataGeneralRequestBody>;
export const PostCustomDatevPushDataGeneralRequestBody = /* @__PURE__ */ z.record(z.string(), z.unknown());

export type PostCustomDatevPushDataPayrollPositiveResponse = z.infer<typeof PostCustomDatevPushDataPayrollPositiveResponse>;
export const PostCustomDatevPushDataPayrollPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ files: z.array(z.strictObject({ name: z.string(), content: z.string() })) }), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostCustomDatevPushDataPayrollRequestBody = z.infer<typeof PostCustomDatevPushDataPayrollRequestBody>;
export const PostCustomDatevPushDataPayrollRequestBody = /* @__PURE__ */ z.strictObject({ payroll_month: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")) });

export type PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsParameterEmployeeId = z.infer<typeof PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsParameterEmployeeId>;
export const PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsParameterEmployeeId = /* @__PURE__ */ z.string();

export type PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsPositiveResponse = z.infer<typeof PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsPositiveResponse>;
export const PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsPositiveResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.record(z.string(), z.unknown()), warnings: z.array(z.strictObject({ message: z.string() })) });

export type PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsRequestBody = z.infer<typeof PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsRequestBody>;
export const PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsRequestBody = /* @__PURE__ */ z.strictObject({ supplement_code: z.string(), effective_date: z.iso.datetime().regex(new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$")), element_amount: z.number().min(-1.7976931348623157e+308).optional(), element_string: z.string().optional() });

export type DataChangedWebhookPayload = z.infer<typeof DataChangedWebhookPayload>;
export const DataChangedWebhookPayload = /* @__PURE__ */ z.strictObject({ id: z.string(), type: z.literal("data-changed"), data: z.strictObject({ integration_id: z.string(), integration_tool: z.string(), integration_category: z.enum(["HRIS", "ATS", "ASSESSMENT", "LMS"]), changed_models: z.array(z.strictObject({ name: z.enum(["hris_legal_entities", "hris_locations", "hris_employees", "hris_absence_types", "hris_absences", "hris_employments", "hris_teams", "hris_time_off_balances", "hris_timesheets", "hris_employee_document_categories", "hris_performance_reviews", "hris_performance_review_cycles", "hris_staffing_entities", "ats_users", "ats_jobs", "ats_job_postings", "ats_candidates", "ats_application_stages", "ats_applications", "ats_screening_questions", "ats_tags", "ats_interviews", "ats_offers", "ats_rejection_reasons", "ats_roles", "lms_users", "lms_course_providers", "lms_skills", "lms_courses", "lms_course_revisions", "lms_course_progressions", "hris_join_employees_teams", "hris_join_staffing_entities_locations", "hris_join_staffing_entities_legal_entities", "hris_join_staffing_entities_groups", "ats_join_candidates_tags", "ats_join_jobs_application_stages", "ats_join_jobs_screening_questions", "ats_join_user_job_role_assignments", "ats_join_jobs_users", "ats_join_users_roles", "ats_join_interviews_users", "lms_join_revisions_skills"]) })) }) });

export type ConnectionFlowFailedWebhookPayload = z.infer<typeof ConnectionFlowFailedWebhookPayload>;
export const ConnectionFlowFailedWebhookPayload = /* @__PURE__ */ z.strictObject({ id: z.string(), type: z.literal("connection-flow-failed"), data: z.strictObject({ integration_tool: z.string(), integration_category: z.enum(["HRIS", "ATS", "ASSESSMENT", "LMS"]), end_user: z.strictObject({ organization_name: z.string(), creator_email: z.email().nullable(), origin_id: z.string().nullable() }), log_url: z.url() }) });

export type IntegrationCreatedWebhookPayload = z.infer<typeof IntegrationCreatedWebhookPayload>;
export const IntegrationCreatedWebhookPayload = /* @__PURE__ */ z.strictObject({ id: z.string(), type: z.literal("integration-created"), data: z.strictObject({ id: z.string(), tool: z.string(), category: z.enum(["HRIS", "ATS", "ASSESSMENT", "LMS"]), end_user: z.strictObject({ organization_name: z.string(), creator_email: z.email().nullable(), origin_id: z.string().nullable() }) }) });

export type IntegrationDeletedWebhookPayload = z.infer<typeof IntegrationDeletedWebhookPayload>;
export const IntegrationDeletedWebhookPayload = /* @__PURE__ */ z.strictObject({ id: z.string(), type: z.literal("integration-deleted"), data: z.strictObject({ id: z.string(), tool: z.string(), category: z.enum(["HRIS", "ATS", "ASSESSMENT", "LMS"]), end_user: z.strictObject({ organization_name: z.string(), creator_email: z.email().nullable(), origin_id: z.string().nullable() }), deleted_at: z.iso.datetime() }) });

export type AssessmentOrderReceivedWebhookPayload = z.infer<typeof AssessmentOrderReceivedWebhookPayload>;
export const AssessmentOrderReceivedWebhookPayload = /* @__PURE__ */ z.strictObject({ id: z.string(), type: z.literal("assessment:order-received"), data: z.strictObject({ id: z.string(), package_id: z.string(), status: z.enum(["OPEN", "COMPLETED", "CANCELLED", "REJECTED"]), integration_id: z.string(), candidate: z.strictObject({ remote_id: z.string().nullable(), email: z.email(), first_name: z.string().nullable(), last_name: z.string().nullable(), phone: z.string().nullable() }), application: z.strictObject({ remote_id: z.string().nullable() }), job: z.strictObject({ remote_id: z.string().nullable(), name: z.string().nullable(), job_code: z.string().nullable(), description: z.string().nullable(), location: z.strictObject({ street_1: z.string().nullable(), street_2: z.string().nullable(), city: z.string().nullable(), state: z.string().nullable(), zip_code: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable() }).partial().nullable(), hiring_team: z.array(z.strictObject({ remote_id: z.string().nullable(), email: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), hiring_team_roles: z.array(z.enum(["RECRUITER", "HIRING_MANAGER"])) })) }) }) });

export type InlineAssessmentOrderReceivedWebhookPayload = z.infer<typeof InlineAssessmentOrderReceivedWebhookPayload>;
export const InlineAssessmentOrderReceivedWebhookPayload = /* @__PURE__ */ z.strictObject({ id: z.string(), type: z.literal("inline-assessment:order-received"), data: z.strictObject({ id: z.string(), package_id: z.string(), status: z.enum(["OPEN", "COMPLETED", "CANCELLED", "REJECTED"]), integration_id: z.string(), candidate: z.strictObject({ remote_id: z.string().nullable(), email: z.email(), first_name: z.string().nullable(), last_name: z.string().nullable(), phone: z.string().nullable() }), application: z.strictObject({ remote_id: z.string().nullable() }), job: z.strictObject({ remote_id: z.string().nullable(), name: z.string().nullable(), job_code: z.string().nullable(), description: z.string().nullable(), location: z.strictObject({ street_1: z.string().nullable(), street_2: z.string().nullable(), city: z.string().nullable(), state: z.string().nullable(), zip_code: z.string().nullable(), country: z.string().nullable(), raw: z.string().nullable() }).partial().nullable(), hiring_team: z.array(z.strictObject({ remote_id: z.string().nullable(), email: z.string().nullable(), first_name: z.string().nullable(), last_name: z.string().nullable(), hiring_team_roles: z.array(z.enum(["RECRUITER", "HIRING_MANAGER"])) })) }) }) });

export type IntegrationStateChangedWebhookPayload = z.infer<typeof IntegrationStateChangedWebhookPayload>;
export const IntegrationStateChangedWebhookPayload = /* @__PURE__ */ z.strictObject({ id: z.string(), type: z.literal("integration-state-changed"), data: z.strictObject({ integration_tool: z.string(), integration_id: z.string(), integration_category: z.enum(["HRIS", "ATS", "ASSESSMENT", "LMS"]), end_user: z.strictObject({ organization_name: z.string(), creator_email: z.email().nullable(), origin_id: z.string().nullable() }), qa_status: z.enum(["PENDING", "FAILED", "PASSED"]), setup_status: z.enum(["INCOMPLETE", "FINAL_SYNC_PENDING", "COMPLETED"]), state: z.enum(["ACTIVE", "INVALID", "INACTIVE"]), updated_at: z.iso.datetime() }) });

export type AiApplyApplicationStatusUpdatedWebhookPayload = z.infer<typeof AiApplyApplicationStatusUpdatedWebhookPayload>;
export const AiApplyApplicationStatusUpdatedWebhookPayload = /* @__PURE__ */ z.strictObject({ id: z.string(), type: z.literal("ai-apply-application-status-updated"), data: z.strictObject({ id: z.string(), job_posting_id: z.string(), status: z.enum(["SUBMITTED", "DUPLICATE", "PENDING", "FAILED"]), created_at: z.iso.datetime(), updated_at: z.iso.datetime() }) });

export type AiApplyJobPostingStatusUpdatedWebhookPayload = z.infer<typeof AiApplyJobPostingStatusUpdatedWebhookPayload>;
export const AiApplyJobPostingStatusUpdatedWebhookPayload = /* @__PURE__ */ z.strictObject({ id: z.string(), type: z.literal("ai-apply-job-posting-status-updated"), data: z.strictObject({ id: z.string(), career_site: z.strictObject({ id: z.string(), label: z.string() }), url: z.string(), job_code: z.string().nullable(), created_at: z.iso.datetime(), updated_at: z.iso.datetime(), archived_at: z.iso.datetime().nullable(), archived_reason: z.enum(["JOB_POSTING_TAKEN_OFFLINE", "MANUAL_ARCHIVE", "REMOVED_FROM_JOB_FEED"]).nullable(), availability: z.enum(["APPLYABLE", "PENDING", "ARCHIVED", "UNAVAILABLE"]) }) });

export type SyncFinishedWebhookPayload = z.infer<typeof SyncFinishedWebhookPayload>;
export const SyncFinishedWebhookPayload = /* @__PURE__ */ z.strictObject({ id: z.string(), type: z.literal("sync-finished"), data: z.strictObject({ sync_id: z.string(), sync_state: z.string(), sync_started_at: z.iso.datetime(), sync_ended_at: z.iso.datetime(), sync_duration_seconds: z.number().int().min(0), integration_id: z.string(), integration_tool: z.string(), integration_category: z.enum(["HRIS", "ATS", "ASSESSMENT", "LMS"]), end_user: z.strictObject({ organization_name: z.string(), creator_email: z.email().nullable(), origin_id: z.string().nullable() }), log_url: z.url() }) });

export type BulkImportJobPostingLocation = z.infer<typeof BulkImportJobPostingLocation>;
export const BulkImportJobPostingLocation = /* @__PURE__ */ z.strictObject({ country: z.string(), postal_code: z.string().optional() });

export type BulkImportJobPostingInput = z.infer<typeof BulkImportJobPostingInput>;
export const BulkImportJobPostingInput = /* @__PURE__ */ z.strictObject({ url: z.url(), career_site_label: z.string(), job_code: z.string().optional(), location: BulkImportJobPostingLocation.nullable().optional() });

export type BulkImportResponse = z.infer<typeof BulkImportResponse>;
export const BulkImportResponse = /* @__PURE__ */ z.strictObject({ status: z.literal("success"), data: z.strictObject({ created: z.number().int(), processed: z.number().int(), archived: z.number().int() }) });

// </Schemas>

// <Endpoints>
export type get_GetCheckApiKey = typeof get_GetCheckApiKey;
export const get_GetCheckApiKey = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/check-api-key"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: /* @__PURE__ */ z.never(),
  responses: { 200: GetCheckApiKeyPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostForceSync = typeof post_PostForceSync;
export const post_PostForceSync = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/force-sync"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostForceSyncRequestBody },
  responses: { 200: PostForceSyncPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostPassthroughToolApi = typeof post_PostPassthroughToolApi;
export const post_PostPassthroughToolApi = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/passthrough/{tool}/{api}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ tool: PostPassthroughToolApiParameterTool, api: PostPassthroughToolApiParameterApi }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostPassthroughToolApiRequestBody },
  responses: { 200: PostPassthroughToolApiPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type delete_DeleteIntegrationsIntegrationId = typeof delete_DeleteIntegrationsIntegrationId;
export const delete_DeleteIntegrationsIntegrationId = {
  method: /* @__PURE__ */ z.literal("DELETE"),
  path: /* @__PURE__ */ z.literal("/integrations/{integration_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ integration_id: DeleteIntegrationsIntegrationIdParameterIntegrationId }), body: DeleteIntegrationsIntegrationIdRequestBody },
  responses: { 200: DeleteIntegrationsIntegrationIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetIntegrationsIntegrationId = typeof get_GetIntegrationsIntegrationId;
export const get_GetIntegrationsIntegrationId = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/integrations/{integration_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ integration_id: GetIntegrationsIntegrationIdParameterIntegrationId }) },
  responses: { 200: GetIntegrationsIntegrationIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type put_PutIntegrationsIntegrationIdEnabled = typeof put_PutIntegrationsIntegrationIdEnabled;
export const put_PutIntegrationsIntegrationIdEnabled = {
  method: /* @__PURE__ */ z.literal("PUT"),
  path: /* @__PURE__ */ z.literal("/integrations/{integration_id}/enabled"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ integration_id: PutIntegrationsIntegrationIdEnabledParameterIntegrationId }), body: PutIntegrationsIntegrationIdEnabledRequestBody },
  responses: { 200: PutIntegrationsIntegrationIdEnabledPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostIntegrationsIntegrationIdRelink = typeof post_PostIntegrationsIntegrationIdRelink;
export const post_PostIntegrationsIntegrationIdRelink = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/integrations/{integration_id}/relink"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ integration_id: PostIntegrationsIntegrationIdRelinkParameterIntegrationId }), body: PostIntegrationsIntegrationIdRelinkRequestBody },
  responses: { 200: PostIntegrationsIntegrationIdRelinkPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostIntegrationsIntegrationIdSetupLink = typeof post_PostIntegrationsIntegrationIdSetupLink;
export const post_PostIntegrationsIntegrationIdSetupLink = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/integrations/{integration_id}/setup-link"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ integration_id: PostIntegrationsIntegrationIdSetupLinkParameterIntegrationId }), body: PostIntegrationsIntegrationIdSetupLinkRequestBody },
  responses: { 200: PostIntegrationsIntegrationIdSetupLinkPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetIntegrationsIntegrationIdIntegrationFields = typeof get_GetIntegrationsIntegrationIdIntegrationFields;
export const get_GetIntegrationsIntegrationIdIntegrationFields = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/integrations/{integration_id}/integration-fields"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetIntegrationsIntegrationIdIntegrationFieldsParameterCursor, page_size: GetIntegrationsIntegrationIdIntegrationFieldsParameterPageSize }).partial().optional(), path: /* @__PURE__ */ z.strictObject({ integration_id: GetIntegrationsIntegrationIdIntegrationFieldsParameterIntegrationId }) },
  responses: { 200: GetIntegrationsIntegrationIdIntegrationFieldsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type patch_PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldId = typeof patch_PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldId;
export const patch_PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldId = {
  method: /* @__PURE__ */ z.literal("PATCH"),
  path: /* @__PURE__ */ z.literal("/integrations/{integration_id}/integration-fields/{integration_field_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ integration_id: PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationId, integration_field_id: PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationFieldId }), body: PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdRequestBody },
  responses: { 200: PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetIntegrationsIntegrationIdCustomFields = typeof get_GetIntegrationsIntegrationIdCustomFields;
export const get_GetIntegrationsIntegrationIdCustomFields = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/integrations/{integration_id}/custom-fields"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetIntegrationsIntegrationIdCustomFieldsParameterCursor, page_size: GetIntegrationsIntegrationIdCustomFieldsParameterPageSize }).partial().optional(), path: /* @__PURE__ */ z.strictObject({ integration_id: GetIntegrationsIntegrationIdCustomFieldsParameterIntegrationId }) },
  responses: { 200: GetIntegrationsIntegrationIdCustomFieldsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type put_PutIntegrationsIntegrationIdCustomFieldsCustomFieldId = typeof put_PutIntegrationsIntegrationIdCustomFieldsCustomFieldId;
export const put_PutIntegrationsIntegrationIdCustomFieldsCustomFieldId = {
  method: /* @__PURE__ */ z.literal("PUT"),
  path: /* @__PURE__ */ z.literal("/integrations/{integration_id}/custom-fields/{custom_field_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ integration_id: PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterIntegrationId, custom_field_id: PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterCustomFieldId }), body: PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdRequestBody },
  responses: { 200: PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetToolsCategory = typeof get_GetToolsCategory;
export const get_GetToolsCategory = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/tools/{category}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ category: GetToolsCategoryParameterCategory }) },
  responses: { 200: GetToolsCategoryPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostHrisProvisioningGroupsGroupIdDiff = typeof post_PostHrisProvisioningGroupsGroupIdDiff;
export const post_PostHrisProvisioningGroupsGroupIdDiff = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/hris/provisioning-groups/{group_id}/diff"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ group_id: PostHrisProvisioningGroupsGroupIdDiffParameterGroupId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostHrisProvisioningGroupsGroupIdDiffRequestBody },
  responses: { 200: PostHrisProvisioningGroupsGroupIdDiffPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostHrisProvisioningGroupsGroupIdSetupLinks = typeof post_PostHrisProvisioningGroupsGroupIdSetupLinks;
export const post_PostHrisProvisioningGroupsGroupIdSetupLinks = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/hris/provisioning-groups/{group_id}/setup-links"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ group_id: PostHrisProvisioningGroupsGroupIdSetupLinksParameterGroupId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostHrisProvisioningGroupsGroupIdSetupLinksRequestBody },
  responses: { 200: PostHrisProvisioningGroupsGroupIdSetupLinksPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisEmployees = typeof get_GetHrisEmployees;
export const get_GetHrisEmployees = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/employees"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisEmployeesParameterCursor, page_size: GetHrisEmployeesParameterPageSize, updated_after: GetHrisEmployeesParameterUpdatedAfter, include_deleted: GetHrisEmployeesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisEmployeesParameterIgnoreUnsupportedFilters, ids: GetHrisEmployeesParameterIds, remote_ids: GetHrisEmployeesParameterRemoteIds, employment_status: GetHrisEmployeesParameterEmploymentStatus, employment_statuses: GetHrisEmployeesParameterEmploymentStatuses, group_ids: GetHrisEmployeesParameterGroupIds, legal_entity_ids: GetHrisEmployeesParameterLegalEntityIds, work_location_ids: GetHrisEmployeesParameterWorkLocationIds, work_emails: GetHrisEmployeesParameterWorkEmails, personal_emails: GetHrisEmployeesParameterPersonalEmails, custom_fields: GetHrisEmployeesParameterCustomFields }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisEmployeesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostHrisEmployees = typeof post_PostHrisEmployees;
export const post_PostHrisEmployees = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/hris/employees"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostHrisEmployeesRequestBody },
  responses: { 200: PostHrisEmployeesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisEmployeesForm = typeof get_GetHrisEmployeesForm;
export const get_GetHrisEmployeesForm = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/employees/form"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisEmployeesFormPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostHrisEmployeesForm = typeof post_PostHrisEmployeesForm;
export const post_PostHrisEmployeesForm = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/hris/employees/form"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostHrisEmployeesFormRequestBody },
  responses: { 200: PostHrisEmployeesFormPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type patch_PatchHrisEmployeesEmployeeId = typeof patch_PatchHrisEmployeesEmployeeId;
export const patch_PatchHrisEmployeesEmployeeId = {
  method: /* @__PURE__ */ z.literal("PATCH"),
  path: /* @__PURE__ */ z.literal("/hris/employees/{employee_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ employee_id: PatchHrisEmployeesEmployeeIdParameterEmployeeId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PatchHrisEmployeesEmployeeIdRequestBody },
  responses: { 200: PatchHrisEmployeesEmployeeIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostHrisEmployeesEmployeeIdDocuments = typeof post_PostHrisEmployeesEmployeeIdDocuments;
export const post_PostHrisEmployeesEmployeeIdDocuments = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/hris/employees/{employee_id}/documents"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ employee_id: PostHrisEmployeesEmployeeIdDocumentsParameterEmployeeId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostHrisEmployeesEmployeeIdDocumentsRequestBody },
  responses: { 200: PostHrisEmployeesEmployeeIdDocumentsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisEmployeeDocumentCategories = typeof get_GetHrisEmployeeDocumentCategories;
export const get_GetHrisEmployeeDocumentCategories = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/employee-document-categories"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisEmployeeDocumentCategoriesParameterCursor, page_size: GetHrisEmployeeDocumentCategoriesParameterPageSize, updated_after: GetHrisEmployeeDocumentCategoriesParameterUpdatedAfter, include_deleted: GetHrisEmployeeDocumentCategoriesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisEmployeeDocumentCategoriesParameterIgnoreUnsupportedFilters, ids: GetHrisEmployeeDocumentCategoriesParameterIds, remote_ids: GetHrisEmployeeDocumentCategoriesParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisEmployeeDocumentCategoriesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisTeams = typeof get_GetHrisTeams;
export const get_GetHrisTeams = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/teams"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisTeamsParameterCursor, page_size: GetHrisTeamsParameterPageSize, updated_after: GetHrisTeamsParameterUpdatedAfter, include_deleted: GetHrisTeamsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisTeamsParameterIgnoreUnsupportedFilters, ids: GetHrisTeamsParameterIds, remote_ids: GetHrisTeamsParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisTeamsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisGroups = typeof get_GetHrisGroups;
export const get_GetHrisGroups = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/groups"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisGroupsParameterCursor, page_size: GetHrisGroupsParameterPageSize, updated_after: GetHrisGroupsParameterUpdatedAfter, include_deleted: GetHrisGroupsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisGroupsParameterIgnoreUnsupportedFilters, ids: GetHrisGroupsParameterIds, remote_ids: GetHrisGroupsParameterRemoteIds, types: GetHrisGroupsParameterTypes, name_contains: GetHrisGroupsParameterNameContains }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisGroupsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisEmployments = typeof get_GetHrisEmployments;
export const get_GetHrisEmployments = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/employments"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisEmploymentsParameterCursor, page_size: GetHrisEmploymentsParameterPageSize, updated_after: GetHrisEmploymentsParameterUpdatedAfter, include_deleted: GetHrisEmploymentsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisEmploymentsParameterIgnoreUnsupportedFilters, ids: GetHrisEmploymentsParameterIds, remote_ids: GetHrisEmploymentsParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisEmploymentsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisLocations = typeof get_GetHrisLocations;
export const get_GetHrisLocations = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/locations"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisLocationsParameterCursor, page_size: GetHrisLocationsParameterPageSize, updated_after: GetHrisLocationsParameterUpdatedAfter, include_deleted: GetHrisLocationsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisLocationsParameterIgnoreUnsupportedFilters, ids: GetHrisLocationsParameterIds, remote_ids: GetHrisLocationsParameterRemoteIds, name_contains: GetHrisLocationsParameterNameContains }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisLocationsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisAbsenceTypes = typeof get_GetHrisAbsenceTypes;
export const get_GetHrisAbsenceTypes = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/absence-types"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisAbsenceTypesParameterCursor, page_size: GetHrisAbsenceTypesParameterPageSize, updated_after: GetHrisAbsenceTypesParameterUpdatedAfter, include_deleted: GetHrisAbsenceTypesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisAbsenceTypesParameterIgnoreUnsupportedFilters, ids: GetHrisAbsenceTypesParameterIds, remote_ids: GetHrisAbsenceTypesParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisAbsenceTypesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisTimeOffBalances = typeof get_GetHrisTimeOffBalances;
export const get_GetHrisTimeOffBalances = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/time-off-balances"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisTimeOffBalancesParameterCursor, page_size: GetHrisTimeOffBalancesParameterPageSize, updated_after: GetHrisTimeOffBalancesParameterUpdatedAfter, include_deleted: GetHrisTimeOffBalancesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisTimeOffBalancesParameterIgnoreUnsupportedFilters, ids: GetHrisTimeOffBalancesParameterIds, remote_ids: GetHrisTimeOffBalancesParameterRemoteIds, employee_id: GetHrisTimeOffBalancesParameterEmployeeId }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisTimeOffBalancesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisAbsences = typeof get_GetHrisAbsences;
export const get_GetHrisAbsences = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/absences"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisAbsencesParameterCursor, page_size: GetHrisAbsencesParameterPageSize, updated_after: GetHrisAbsencesParameterUpdatedAfter, include_deleted: GetHrisAbsencesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisAbsencesParameterIgnoreUnsupportedFilters, ids: GetHrisAbsencesParameterIds, remote_ids: GetHrisAbsencesParameterRemoteIds, date_from: GetHrisAbsencesParameterDateFrom, date_until: GetHrisAbsencesParameterDateUntil, type_ids: GetHrisAbsencesParameterTypeIds, employee_id: GetHrisAbsencesParameterEmployeeId, time_from: GetHrisAbsencesParameterTimeFrom, time_until: GetHrisAbsencesParameterTimeUntil }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisAbsencesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostHrisAbsences = typeof post_PostHrisAbsences;
export const post_PostHrisAbsences = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/hris/absences"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostHrisAbsencesRequestBody },
  responses: { 200: PostHrisAbsencesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type delete_DeleteHrisAbsencesAbsenceId = typeof delete_DeleteHrisAbsencesAbsenceId;
export const delete_DeleteHrisAbsencesAbsenceId = {
  method: /* @__PURE__ */ z.literal("DELETE"),
  path: /* @__PURE__ */ z.literal("/hris/absences/{absence_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ absence_id: DeleteHrisAbsencesAbsenceIdParameterAbsenceId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: DeleteHrisAbsencesAbsenceIdRequestBody },
  responses: { 200: DeleteHrisAbsencesAbsenceIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisLegalEntities = typeof get_GetHrisLegalEntities;
export const get_GetHrisLegalEntities = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/legal-entities"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisLegalEntitiesParameterCursor, page_size: GetHrisLegalEntitiesParameterPageSize, updated_after: GetHrisLegalEntitiesParameterUpdatedAfter, include_deleted: GetHrisLegalEntitiesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisLegalEntitiesParameterIgnoreUnsupportedFilters, ids: GetHrisLegalEntitiesParameterIds, remote_ids: GetHrisLegalEntitiesParameterRemoteIds, name_contains: GetHrisLegalEntitiesParameterNameContains }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisLegalEntitiesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisTimesheets = typeof get_GetHrisTimesheets;
export const get_GetHrisTimesheets = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/timesheets"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisTimesheetsParameterCursor, page_size: GetHrisTimesheetsParameterPageSize, updated_after: GetHrisTimesheetsParameterUpdatedAfter, include_deleted: GetHrisTimesheetsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisTimesheetsParameterIgnoreUnsupportedFilters, ids: GetHrisTimesheetsParameterIds, remote_ids: GetHrisTimesheetsParameterRemoteIds, employee_id: GetHrisTimesheetsParameterEmployeeId, started_before: GetHrisTimesheetsParameterStartedBefore, started_after: GetHrisTimesheetsParameterStartedAfter, ended_before: GetHrisTimesheetsParameterEndedBefore, ended_after: GetHrisTimesheetsParameterEndedAfter }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisTimesheetsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisPerformanceReviewCycles = typeof get_GetHrisPerformanceReviewCycles;
export const get_GetHrisPerformanceReviewCycles = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/performance-review-cycles"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisPerformanceReviewCyclesParameterCursor, page_size: GetHrisPerformanceReviewCyclesParameterPageSize, updated_after: GetHrisPerformanceReviewCyclesParameterUpdatedAfter, include_deleted: GetHrisPerformanceReviewCyclesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisPerformanceReviewCyclesParameterIgnoreUnsupportedFilters, ids: GetHrisPerformanceReviewCyclesParameterIds, remote_ids: GetHrisPerformanceReviewCyclesParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisPerformanceReviewCyclesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisPerformanceReviews = typeof get_GetHrisPerformanceReviews;
export const get_GetHrisPerformanceReviews = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/performance-reviews"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisPerformanceReviewsParameterCursor, page_size: GetHrisPerformanceReviewsParameterPageSize, updated_after: GetHrisPerformanceReviewsParameterUpdatedAfter, include_deleted: GetHrisPerformanceReviewsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisPerformanceReviewsParameterIgnoreUnsupportedFilters, ids: GetHrisPerformanceReviewsParameterIds, remote_ids: GetHrisPerformanceReviewsParameterRemoteIds, types: GetHrisPerformanceReviewsParameterTypes, review_cycle_ids: GetHrisPerformanceReviewsParameterReviewCycleIds, reviewee_ids: GetHrisPerformanceReviewsParameterRevieweeIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisPerformanceReviewsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisSkills = typeof get_GetHrisSkills;
export const get_GetHrisSkills = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/skills"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ ids: GetHrisSkillsParameterIds, remote_ids: GetHrisSkillsParameterRemoteIds, name_contains: GetHrisSkillsParameterNameContains }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisSkillsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostHrisSkills = typeof post_PostHrisSkills;
export const post_PostHrisSkills = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/hris/skills"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostHrisSkillsRequestBody },
  responses: { 200: PostHrisSkillsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type patch_PatchHrisSkillsSkillId = typeof patch_PatchHrisSkillsSkillId;
export const patch_PatchHrisSkillsSkillId = {
  method: /* @__PURE__ */ z.literal("PATCH"),
  path: /* @__PURE__ */ z.literal("/hris/skills/{skill_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ skill_id: PatchHrisSkillsSkillIdParameterSkillId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PatchHrisSkillsSkillIdRequestBody },
  responses: { 200: PatchHrisSkillsSkillIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type delete_DeleteHrisSkillsSkillId = typeof delete_DeleteHrisSkillsSkillId;
export const delete_DeleteHrisSkillsSkillId = {
  method: /* @__PURE__ */ z.literal("DELETE"),
  path: /* @__PURE__ */ z.literal("/hris/skills/{skill_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ skill_id: DeleteHrisSkillsSkillIdParameterSkillId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: DeleteHrisSkillsSkillIdRequestBody },
  responses: { 200: DeleteHrisSkillsSkillIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisEmployeeSkillAssignments = typeof get_GetHrisEmployeeSkillAssignments;
export const get_GetHrisEmployeeSkillAssignments = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/employee-skill-assignments"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ ids: GetHrisEmployeeSkillAssignmentsParameterIds, remote_ids: GetHrisEmployeeSkillAssignmentsParameterRemoteIds, employee_ids: GetHrisEmployeeSkillAssignmentsParameterEmployeeIds, skill_ids: GetHrisEmployeeSkillAssignmentsParameterSkillIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisEmployeeSkillAssignmentsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostHrisEmployeeSkillAssignments = typeof post_PostHrisEmployeeSkillAssignments;
export const post_PostHrisEmployeeSkillAssignments = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/hris/employee-skill-assignments"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostHrisEmployeeSkillAssignmentsRequestBody },
  responses: { 200: PostHrisEmployeeSkillAssignmentsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type patch_PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId = typeof patch_PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId;
export const patch_PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId = {
  method: /* @__PURE__ */ z.literal("PATCH"),
  path: /* @__PURE__ */ z.literal("/hris/employee-skill-assignments/{employee_skill_assignment_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ employee_skill_assignment_id: PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody },
  responses: { 200: PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type delete_DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId = typeof delete_DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId;
export const delete_DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId = {
  method: /* @__PURE__ */ z.literal("DELETE"),
  path: /* @__PURE__ */ z.literal("/hris/employee-skill-assignments/{employee_skill_assignment_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ employee_skill_assignment_id: DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody },
  responses: { 200: DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetHrisStaffingEntities = typeof get_GetHrisStaffingEntities;
export const get_GetHrisStaffingEntities = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/hris/staffing-entities"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetHrisStaffingEntitiesParameterCursor, page_size: GetHrisStaffingEntitiesParameterPageSize, updated_after: GetHrisStaffingEntitiesParameterUpdatedAfter, include_deleted: GetHrisStaffingEntitiesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisStaffingEntitiesParameterIgnoreUnsupportedFilters, ids: GetHrisStaffingEntitiesParameterIds, remote_ids: GetHrisStaffingEntitiesParameterRemoteIds, model_types: GetHrisStaffingEntitiesParameterModelTypes, statuses: GetHrisStaffingEntitiesParameterStatuses }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetHrisStaffingEntitiesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsApplications = typeof get_GetAtsApplications;
export const get_GetAtsApplications = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/applications"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAtsApplicationsParameterCursor, page_size: GetAtsApplicationsParameterPageSize, updated_after: GetAtsApplicationsParameterUpdatedAfter, include_deleted: GetAtsApplicationsParameterIncludeDeleted, ignore_unsupported_filters: GetAtsApplicationsParameterIgnoreUnsupportedFilters, ids: GetAtsApplicationsParameterIds, remote_ids: GetAtsApplicationsParameterRemoteIds, outcome: GetAtsApplicationsParameterOutcome, outcomes: GetAtsApplicationsParameterOutcomes, job_ids: GetAtsApplicationsParameterJobIds, job_remote_ids: GetAtsApplicationsParameterJobRemoteIds, current_stage_ids: GetAtsApplicationsParameterCurrentStageIds, remote_created_after: GetAtsApplicationsParameterRemoteCreatedAfter }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsApplicationsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type put_PutAtsApplicationsApplicationIdStage = typeof put_PutAtsApplicationsApplicationIdStage;
export const put_PutAtsApplicationsApplicationIdStage = {
  method: /* @__PURE__ */ z.literal("PUT"),
  path: /* @__PURE__ */ z.literal("/ats/applications/{application_id}/stage"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ application_id: PutAtsApplicationsApplicationIdStageParameterApplicationId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PutAtsApplicationsApplicationIdStageRequestBody },
  responses: { 200: PutAtsApplicationsApplicationIdStagePositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsApplicationsApplicationIdResultLinks = typeof post_PostAtsApplicationsApplicationIdResultLinks;
export const post_PostAtsApplicationsApplicationIdResultLinks = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/applications/{application_id}/result-links"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ application_id: PostAtsApplicationsApplicationIdResultLinksParameterApplicationId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsApplicationsApplicationIdResultLinksRequestBody },
  responses: { 200: PostAtsApplicationsApplicationIdResultLinksPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsApplicationsApplicationIdNotes = typeof post_PostAtsApplicationsApplicationIdNotes;
export const post_PostAtsApplicationsApplicationIdNotes = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/applications/{application_id}/notes"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ application_id: PostAtsApplicationsApplicationIdNotesParameterApplicationId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsApplicationsApplicationIdNotesRequestBody },
  responses: { 200: PostAtsApplicationsApplicationIdNotesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsApplicationsApplicationIdAttachments = typeof get_GetAtsApplicationsApplicationIdAttachments;
export const get_GetAtsApplicationsApplicationIdAttachments = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/applications/{application_id}/attachments"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ application_id: GetAtsApplicationsApplicationIdAttachmentsParameterApplicationId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsApplicationsApplicationIdAttachmentsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsApplicationsApplicationIdAttachments = typeof post_PostAtsApplicationsApplicationIdAttachments;
export const post_PostAtsApplicationsApplicationIdAttachments = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/applications/{application_id}/attachments"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ application_id: PostAtsApplicationsApplicationIdAttachmentsParameterApplicationId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsApplicationsApplicationIdAttachmentsRequestBody },
  responses: { 200: PostAtsApplicationsApplicationIdAttachmentsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsApplicationsApplicationIdReject = typeof post_PostAtsApplicationsApplicationIdReject;
export const post_PostAtsApplicationsApplicationIdReject = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/applications/{application_id}/reject"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ application_id: PostAtsApplicationsApplicationIdRejectParameterApplicationId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsApplicationsApplicationIdRejectRequestBody },
  responses: { 200: PostAtsApplicationsApplicationIdRejectPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsApplicationsApplicationIdInterviews = typeof post_PostAtsApplicationsApplicationIdInterviews;
export const post_PostAtsApplicationsApplicationIdInterviews = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/applications/{application_id}/interviews"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ application_id: PostAtsApplicationsApplicationIdInterviewsParameterApplicationId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsApplicationsApplicationIdInterviewsRequestBody },
  responses: { 200: PostAtsApplicationsApplicationIdInterviewsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type patch_PatchAtsApplicationsApplicationIdInterviews = typeof patch_PatchAtsApplicationsApplicationIdInterviews;
export const patch_PatchAtsApplicationsApplicationIdInterviews = {
  method: /* @__PURE__ */ z.literal("PATCH"),
  path: /* @__PURE__ */ z.literal("/ats/applications/{application_id}/interviews"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ application_id: PatchAtsApplicationsApplicationIdInterviewsParameterApplicationId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PatchAtsApplicationsApplicationIdInterviewsRequestBody },
  responses: { 200: PatchAtsApplicationsApplicationIdInterviewsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsCandidates = typeof get_GetAtsCandidates;
export const get_GetAtsCandidates = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/candidates"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAtsCandidatesParameterCursor, page_size: GetAtsCandidatesParameterPageSize, updated_after: GetAtsCandidatesParameterUpdatedAfter, include_deleted: GetAtsCandidatesParameterIncludeDeleted, ignore_unsupported_filters: GetAtsCandidatesParameterIgnoreUnsupportedFilters, ids: GetAtsCandidatesParameterIds, remote_ids: GetAtsCandidatesParameterRemoteIds, email: GetAtsCandidatesParameterEmail, job_ids: GetAtsCandidatesParameterJobIds, first_name: GetAtsCandidatesParameterFirstName, last_name: GetAtsCandidatesParameterLastName }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsCandidatesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsCandidates = typeof post_PostAtsCandidates;
export const post_PostAtsCandidates = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/candidates"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsCandidatesRequestBody },
  responses: { 200: PostAtsCandidatesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsCandidatesCandidateIdAttachments = typeof get_GetAtsCandidatesCandidateIdAttachments;
export const get_GetAtsCandidatesCandidateIdAttachments = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/candidates/{candidate_id}/attachments"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ candidate_id: GetAtsCandidatesCandidateIdAttachmentsParameterCandidateId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsCandidatesCandidateIdAttachmentsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsCandidatesCandidateIdAttachments = typeof post_PostAtsCandidatesCandidateIdAttachments;
export const post_PostAtsCandidatesCandidateIdAttachments = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/candidates/{candidate_id}/attachments"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ candidate_id: PostAtsCandidatesCandidateIdAttachmentsParameterCandidateId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsCandidatesCandidateIdAttachmentsRequestBody },
  responses: { 200: PostAtsCandidatesCandidateIdAttachmentsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsCandidatesCandidateIdResultLinks = typeof post_PostAtsCandidatesCandidateIdResultLinks;
export const post_PostAtsCandidatesCandidateIdResultLinks = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/candidates/{candidate_id}/result-links"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ candidate_id: PostAtsCandidatesCandidateIdResultLinksParameterCandidateId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsCandidatesCandidateIdResultLinksRequestBody },
  responses: { 200: PostAtsCandidatesCandidateIdResultLinksPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsCandidatesCandidateIdTags = typeof post_PostAtsCandidatesCandidateIdTags;
export const post_PostAtsCandidatesCandidateIdTags = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/candidates/{candidate_id}/tags"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ candidate_id: PostAtsCandidatesCandidateIdTagsParameterCandidateId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsCandidatesCandidateIdTagsRequestBody },
  responses: { 200: PostAtsCandidatesCandidateIdTagsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type delete_DeleteAtsCandidatesCandidateIdTags = typeof delete_DeleteAtsCandidatesCandidateIdTags;
export const delete_DeleteAtsCandidatesCandidateIdTags = {
  method: /* @__PURE__ */ z.literal("DELETE"),
  path: /* @__PURE__ */ z.literal("/ats/candidates/{candidate_id}/tags"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ candidate_id: DeleteAtsCandidatesCandidateIdTagsParameterCandidateId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: DeleteAtsCandidatesCandidateIdTagsRequestBody },
  responses: { 200: DeleteAtsCandidatesCandidateIdTagsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsTags = typeof get_GetAtsTags;
export const get_GetAtsTags = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/tags"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAtsTagsParameterCursor, page_size: GetAtsTagsParameterPageSize, updated_after: GetAtsTagsParameterUpdatedAfter, include_deleted: GetAtsTagsParameterIncludeDeleted, ignore_unsupported_filters: GetAtsTagsParameterIgnoreUnsupportedFilters, ids: GetAtsTagsParameterIds, remote_ids: GetAtsTagsParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsTagsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsApplicationStages = typeof get_GetAtsApplicationStages;
export const get_GetAtsApplicationStages = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/application-stages"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAtsApplicationStagesParameterCursor, page_size: GetAtsApplicationStagesParameterPageSize, updated_after: GetAtsApplicationStagesParameterUpdatedAfter, include_deleted: GetAtsApplicationStagesParameterIncludeDeleted, ignore_unsupported_filters: GetAtsApplicationStagesParameterIgnoreUnsupportedFilters, ids: GetAtsApplicationStagesParameterIds, remote_ids: GetAtsApplicationStagesParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsApplicationStagesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsJobs = typeof get_GetAtsJobs;
export const get_GetAtsJobs = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/jobs"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAtsJobsParameterCursor, page_size: GetAtsJobsParameterPageSize, updated_after: GetAtsJobsParameterUpdatedAfter, include_deleted: GetAtsJobsParameterIncludeDeleted, ignore_unsupported_filters: GetAtsJobsParameterIgnoreUnsupportedFilters, ids: GetAtsJobsParameterIds, remote_ids: GetAtsJobsParameterRemoteIds, job_codes: GetAtsJobsParameterJobCodes, post_url: GetAtsJobsParameterPostUrl, status: GetAtsJobsParameterStatus, statuses: GetAtsJobsParameterStatuses, employment_types: GetAtsJobsParameterEmploymentTypes, visibilities: GetAtsJobsParameterVisibilities, remote_created_after: GetAtsJobsParameterRemoteCreatedAfter, name_contains: GetAtsJobsParameterNameContains }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsJobsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsJobsJobIdApplications = typeof post_PostAtsJobsJobIdApplications;
export const post_PostAtsJobsJobIdApplications = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/jobs/{job_id}/applications"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ job_id: PostAtsJobsJobIdApplicationsParameterJobId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsJobsJobIdApplicationsRequestBody },
  responses: { 200: PostAtsJobsJobIdApplicationsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsUsers = typeof get_GetAtsUsers;
export const get_GetAtsUsers = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/users"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAtsUsersParameterCursor, page_size: GetAtsUsersParameterPageSize, updated_after: GetAtsUsersParameterUpdatedAfter, include_deleted: GetAtsUsersParameterIncludeDeleted, ignore_unsupported_filters: GetAtsUsersParameterIgnoreUnsupportedFilters, ids: GetAtsUsersParameterIds, remote_ids: GetAtsUsersParameterRemoteIds, emails: GetAtsUsersParameterEmails }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsUsersPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsRoles = typeof get_GetAtsRoles;
export const get_GetAtsRoles = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/roles"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAtsRolesParameterCursor, page_size: GetAtsRolesParameterPageSize, updated_after: GetAtsRolesParameterUpdatedAfter, include_deleted: GetAtsRolesParameterIncludeDeleted, ignore_unsupported_filters: GetAtsRolesParameterIgnoreUnsupportedFilters, ids: GetAtsRolesParameterIds, remote_ids: GetAtsRolesParameterRemoteIds, scopes: GetAtsRolesParameterScopes }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsRolesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsOffers = typeof get_GetAtsOffers;
export const get_GetAtsOffers = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/offers"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAtsOffersParameterCursor, page_size: GetAtsOffersParameterPageSize, updated_after: GetAtsOffersParameterUpdatedAfter, include_deleted: GetAtsOffersParameterIncludeDeleted, ignore_unsupported_filters: GetAtsOffersParameterIgnoreUnsupportedFilters, ids: GetAtsOffersParameterIds, remote_ids: GetAtsOffersParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsOffersPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsRejectionReasons = typeof get_GetAtsRejectionReasons;
export const get_GetAtsRejectionReasons = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/rejection-reasons"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAtsRejectionReasonsParameterCursor, page_size: GetAtsRejectionReasonsParameterPageSize, updated_after: GetAtsRejectionReasonsParameterUpdatedAfter, include_deleted: GetAtsRejectionReasonsParameterIncludeDeleted, ignore_unsupported_filters: GetAtsRejectionReasonsParameterIgnoreUnsupportedFilters, ids: GetAtsRejectionReasonsParameterIds, remote_ids: GetAtsRejectionReasonsParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsRejectionReasonsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsInterviews = typeof get_GetAtsInterviews;
export const get_GetAtsInterviews = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/interviews"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAtsInterviewsParameterCursor, page_size: GetAtsInterviewsParameterPageSize, updated_after: GetAtsInterviewsParameterUpdatedAfter, include_deleted: GetAtsInterviewsParameterIncludeDeleted, ignore_unsupported_filters: GetAtsInterviewsParameterIgnoreUnsupportedFilters, ids: GetAtsInterviewsParameterIds, remote_ids: GetAtsInterviewsParameterRemoteIds, job_ids: GetAtsInterviewsParameterJobIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsInterviewsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsActionsAtsCreateCandidate = typeof get_GetAtsActionsAtsCreateCandidate;
export const get_GetAtsActionsAtsCreateCandidate = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/actions/ats_create_candidate"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsActionsAtsCreateCandidatePositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsActionsAtsCreateApplication = typeof get_GetAtsActionsAtsCreateApplication;
export const get_GetAtsActionsAtsCreateApplication = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/actions/ats_create_application"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsActionsAtsCreateApplicationPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsActionsAtsAddApplicationAttachment = typeof get_GetAtsActionsAtsAddApplicationAttachment;
export const get_GetAtsActionsAtsAddApplicationAttachment = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/actions/ats_add_application_attachment"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsActionsAtsAddApplicationAttachmentPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAtsActionsAtsAddCandidateAttachment = typeof get_GetAtsActionsAtsAddCandidateAttachment;
export const get_GetAtsActionsAtsAddCandidateAttachment = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ats/actions/ats_add_candidate_attachment"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAtsActionsAtsAddCandidateAttachmentPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsImportTrackedApplication = typeof post_PostAtsImportTrackedApplication;
export const post_PostAtsImportTrackedApplication = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/import-tracked-application"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsImportTrackedApplicationRequestBody },
  responses: { 200: PostAtsImportTrackedApplicationPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAtsCustomAvionteSyncedJobs = typeof post_PostAtsCustomAvionteSyncedJobs;
export const post_PostAtsCustomAvionteSyncedJobs = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ats/custom/avionte/synced-jobs"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostAtsCustomAvionteSyncedJobsRequestBody },
  responses: { 200: PostAtsCustomAvionteSyncedJobsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type delete_DeleteAtsCustomAvionteSyncedJobsJobRemoteId = typeof delete_DeleteAtsCustomAvionteSyncedJobsJobRemoteId;
export const delete_DeleteAtsCustomAvionteSyncedJobsJobRemoteId = {
  method: /* @__PURE__ */ z.literal("DELETE"),
  path: /* @__PURE__ */ z.literal("/ats/custom/avionte/synced-jobs/{job_remote_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ job_remote_id: DeleteAtsCustomAvionteSyncedJobsJobRemoteIdParameterJobRemoteId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: DeleteAtsCustomAvionteSyncedJobsJobRemoteIdRequestBody },
  responses: { 200: DeleteAtsCustomAvionteSyncedJobsJobRemoteIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAssessmentPackages = typeof get_GetAssessmentPackages;
export const get_GetAssessmentPackages = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/assessment/packages"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAssessmentPackagesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type put_PutAssessmentPackages = typeof put_PutAssessmentPackages;
export const put_PutAssessmentPackages = {
  method: /* @__PURE__ */ z.literal("PUT"),
  path: /* @__PURE__ */ z.literal("/assessment/packages"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PutAssessmentPackagesRequestBody },
  responses: { 200: PutAssessmentPackagesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAssessmentOrders = typeof get_GetAssessmentOrders;
export const get_GetAssessmentOrders = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/assessment/orders"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAssessmentOrdersParameterCursor, page_size: GetAssessmentOrdersParameterPageSize, ids: GetAssessmentOrdersParameterIds, statuses: GetAssessmentOrdersParameterStatuses, created_after: GetAssessmentOrdersParameterCreatedAfter }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAssessmentOrdersPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAssessmentOrdersOpen = typeof get_GetAssessmentOrdersOpen;
export const get_GetAssessmentOrdersOpen = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/assessment/orders/open"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAssessmentOrdersOpenParameterCursor, page_size: GetAssessmentOrdersOpenParameterPageSize }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetAssessmentOrdersOpenPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type put_PutAssessmentOrdersAssessmentOrderIdResult = typeof put_PutAssessmentOrdersAssessmentOrderIdResult;
export const put_PutAssessmentOrdersAssessmentOrderIdResult = {
  method: /* @__PURE__ */ z.literal("PUT"),
  path: /* @__PURE__ */ z.literal("/assessment/orders/{assessment_order_id}/result"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ assessment_order_id: PutAssessmentOrdersAssessmentOrderIdResultParameterAssessmentOrderId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PutAssessmentOrdersAssessmentOrderIdResultRequestBody },
  responses: { 200: PutAssessmentOrdersAssessmentOrderIdResultPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetLmsUsers = typeof get_GetLmsUsers;
export const get_GetLmsUsers = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/lms/users"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetLmsUsersParameterCursor, page_size: GetLmsUsersParameterPageSize, updated_after: GetLmsUsersParameterUpdatedAfter, include_deleted: GetLmsUsersParameterIncludeDeleted, ignore_unsupported_filters: GetLmsUsersParameterIgnoreUnsupportedFilters, ids: GetLmsUsersParameterIds, remote_ids: GetLmsUsersParameterRemoteIds, work_emails: GetLmsUsersParameterWorkEmails }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetLmsUsersPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetLmsCourseProgressions = typeof get_GetLmsCourseProgressions;
export const get_GetLmsCourseProgressions = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/lms/course-progressions"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetLmsCourseProgressionsParameterCursor, page_size: GetLmsCourseProgressionsParameterPageSize, updated_after: GetLmsCourseProgressionsParameterUpdatedAfter, include_deleted: GetLmsCourseProgressionsParameterIncludeDeleted, ignore_unsupported_filters: GetLmsCourseProgressionsParameterIgnoreUnsupportedFilters, ids: GetLmsCourseProgressionsParameterIds, remote_ids: GetLmsCourseProgressionsParameterRemoteIds, user_ids: GetLmsCourseProgressionsParameterUserIds, course_ids: GetLmsCourseProgressionsParameterCourseIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetLmsCourseProgressionsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostLmsCourseProgressions = typeof post_PostLmsCourseProgressions;
export const post_PostLmsCourseProgressions = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/lms/course-progressions"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostLmsCourseProgressionsRequestBody },
  responses: { 200: PostLmsCourseProgressionsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostLmsCourseProgressionsCourseProgressionIdComplete = typeof post_PostLmsCourseProgressionsCourseProgressionIdComplete;
export const post_PostLmsCourseProgressionsCourseProgressionIdComplete = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/lms/course-progressions/{course_progression_id}/complete"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ course_progression_id: PostLmsCourseProgressionsCourseProgressionIdCompleteParameterCourseProgressionId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostLmsCourseProgressionsCourseProgressionIdCompleteRequestBody },
  responses: { 200: PostLmsCourseProgressionsCourseProgressionIdCompletePositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetLmsCourses = typeof get_GetLmsCourses;
export const get_GetLmsCourses = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/lms/courses"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetLmsCoursesParameterCursor, page_size: GetLmsCoursesParameterPageSize, updated_after: GetLmsCoursesParameterUpdatedAfter, include_deleted: GetLmsCoursesParameterIncludeDeleted, ignore_unsupported_filters: GetLmsCoursesParameterIgnoreUnsupportedFilters, ids: GetLmsCoursesParameterIds, remote_ids: GetLmsCoursesParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetLmsCoursesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostLmsCoursesBulk = typeof post_PostLmsCoursesBulk;
export const post_PostLmsCoursesBulk = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/lms/courses/bulk"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostLmsCoursesBulkRequestBody },
  responses: { 200: PostLmsCoursesBulkPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetLmsCoursesBulkTaskId = typeof get_GetLmsCoursesBulkTaskId;
export const get_GetLmsCoursesBulkTaskId = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/lms/courses/bulk/{task_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ task_id: GetLmsCoursesBulkTaskIdParameterTaskId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetLmsCoursesBulkTaskIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostLmsCoursesCourseIdDeactivate = typeof post_PostLmsCoursesCourseIdDeactivate;
export const post_PostLmsCoursesCourseIdDeactivate = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/lms/courses/{course_id}/deactivate"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ course_id: PostLmsCoursesCourseIdDeactivateParameterCourseId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostLmsCoursesCourseIdDeactivateRequestBody },
  responses: { 200: PostLmsCoursesCourseIdDeactivatePositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetLmsSkills = typeof get_GetLmsSkills;
export const get_GetLmsSkills = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/lms/skills"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetLmsSkillsParameterCursor, page_size: GetLmsSkillsParameterPageSize, updated_after: GetLmsSkillsParameterUpdatedAfter, include_deleted: GetLmsSkillsParameterIncludeDeleted, ignore_unsupported_filters: GetLmsSkillsParameterIgnoreUnsupportedFilters, ids: GetLmsSkillsParameterIds, remote_ids: GetLmsSkillsParameterRemoteIds }).partial().optional(), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetLmsSkillsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAiApplyCareerSites = typeof post_PostAiApplyCareerSites;
export const post_PostAiApplyCareerSites = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ai-apply/career-sites"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { body: PostAiApplyCareerSitesRequestBody },
  responses: { 200: PostAiApplyCareerSitesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAiApplyCareerSites = typeof get_GetAiApplyCareerSites;
export const get_GetAiApplyCareerSites = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ai-apply/career-sites"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAiApplyCareerSitesParameterCursor, page_size: GetAiApplyCareerSitesParameterPageSize, ids: GetAiApplyCareerSitesParameterIds }).partial().optional() },
  responses: { 200: GetAiApplyCareerSitesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAiApplyPostings = typeof get_GetAiApplyPostings;
export const get_GetAiApplyPostings = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ai-apply/postings"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAiApplyPostingsParameterCursor, page_size: GetAiApplyPostingsParameterPageSize, ids: GetAiApplyPostingsParameterIds, career_site_ids: GetAiApplyPostingsParameterCareerSiteIds, job_codes: GetAiApplyPostingsParameterJobCodes }).partial().optional() },
  responses: { 200: GetAiApplyPostingsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAiApplyPostings = typeof post_PostAiApplyPostings;
export const post_PostAiApplyPostings = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ai-apply/postings"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { body: PostAiApplyPostingsRequestBody },
  responses: { 200: PostAiApplyPostingsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAiApplyPostingsPostingIdInquire = typeof post_PostAiApplyPostingsPostingIdInquire;
export const post_PostAiApplyPostingsPostingIdInquire = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ai-apply/postings/{posting_id}/inquire"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ posting_id: PostAiApplyPostingsPostingIdInquireParameterPostingId }), body: PostAiApplyPostingsPostingIdInquireRequestBody },
  responses: { 200: PostAiApplyPostingsPostingIdInquirePositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAiApplyApply = typeof post_PostAiApplyApply;
export const post_PostAiApplyApply = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ai-apply/apply"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { body: PostAiApplyApplyRequestBody },
  responses: { 200: PostAiApplyApplyPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAiApplyApplications = typeof get_GetAiApplyApplications;
export const get_GetAiApplyApplications = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ai-apply/applications"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAiApplyApplicationsParameterCursor, page_size: GetAiApplyApplicationsParameterPageSize, ids: GetAiApplyApplicationsParameterIds, job_posting_ids: GetAiApplyApplicationsParameterJobPostingIds }).partial().optional() },
  responses: { 200: GetAiApplyApplicationsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAiApplyUnifiedApiJobs = typeof get_GetAiApplyUnifiedApiJobs;
export const get_GetAiApplyUnifiedApiJobs = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ai-apply/unified-api/jobs"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAiApplyUnifiedApiJobsParameterCursor, page_size: GetAiApplyUnifiedApiJobsParameterPageSize, ids: GetAiApplyUnifiedApiJobsParameterIds, remote_ids: GetAiApplyUnifiedApiJobsParameterRemoteIds, job_codes: GetAiApplyUnifiedApiJobsParameterJobCodes, career_site_ids: GetAiApplyUnifiedApiJobsParameterCareerSiteIds }).partial().optional() },
  responses: { 200: GetAiApplyUnifiedApiJobsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAiApplyUnifiedApiJobsJobIdApplications = typeof post_PostAiApplyUnifiedApiJobsJobIdApplications;
export const post_PostAiApplyUnifiedApiJobsJobIdApplications = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ai-apply/unified-api/jobs/{job_id}/applications"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ job_id: PostAiApplyUnifiedApiJobsJobIdApplicationsParameterJobId }), body: PostAiApplyUnifiedApiJobsJobIdApplicationsRequestBody },
  responses: { 200: PostAiApplyUnifiedApiJobsJobIdApplicationsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetAiApplyJobFeeds = typeof get_GetAiApplyJobFeeds;
export const get_GetAiApplyJobFeeds = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/ai-apply/job-feeds"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ cursor: GetAiApplyJobFeedsParameterCursor, page_size: GetAiApplyJobFeedsParameterPageSize, ids: GetAiApplyJobFeedsParameterIds }).partial().optional() },
  responses: { 200: GetAiApplyJobFeedsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAiApplyJobFeeds = typeof post_PostAiApplyJobFeeds;
export const post_PostAiApplyJobFeeds = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ai-apply/job-feeds"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { body: PostAiApplyJobFeedsRequestBody },
  responses: { 200: PostAiApplyJobFeedsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostConnectCreateLink = typeof post_PostConnectCreateLink;
export const post_PostConnectCreateLink = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/connect/create-link"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { body: PostConnectCreateLinkRequestBody },
  responses: { 200: PostConnectCreateLinkPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetConnectIntegrationByTokenToken = typeof get_GetConnectIntegrationByTokenToken;
export const get_GetConnectIntegrationByTokenToken = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/connect/integration-by-token/{token}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ token: GetConnectIntegrationByTokenTokenParameterToken }) },
  responses: { 200: GetConnectIntegrationByTokenTokenPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostConnectActivateIntegration = typeof post_PostConnectActivateIntegration;
export const post_PostConnectActivateIntegration = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/connect/activate-integration"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { body: PostConnectActivateIntegrationRequestBody },
  responses: { 200: PostConnectActivateIntegrationPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetCustomDatevSystemInformation = typeof get_GetCustomDatevSystemInformation;
export const get_GetCustomDatevSystemInformation = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/custom/datev/system-information"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetCustomDatevSystemInformationPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostCustomDatevPassthrough = typeof post_PostCustomDatevPassthrough;
export const post_PostCustomDatevPassthrough = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/custom/datev/passthrough"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostCustomDatevPassthroughRequestBody },
  responses: { 200: PostCustomDatevPassthroughPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetCustomDatevCheckEauPermission = typeof get_GetCustomDatevCheckEauPermission;
export const get_GetCustomDatevCheckEauPermission = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/custom/datev/check-eau-permission"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetCustomDatevCheckEauPermissionPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetCustomDatevEauRequestsEauId = typeof get_GetCustomDatevEauRequestsEauId;
export const get_GetCustomDatevEauRequestsEauId = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/custom/datev/eau-requests/{eau_id}"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ eau_id: GetCustomDatevEauRequestsEauIdParameterEauId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetCustomDatevEauRequestsEauIdPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetCustomDatevCheckDocumentPermission = typeof get_GetCustomDatevCheckDocumentPermission;
export const get_GetCustomDatevCheckDocumentPermission = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/custom/datev/check-document-permission"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetCustomDatevCheckDocumentPermissionPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetCustomDatevAvailableDocuments = typeof get_GetCustomDatevAvailableDocuments;
export const get_GetCustomDatevAvailableDocuments = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/custom/datev/available-documents"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { query: /* @__PURE__ */ z.strictObject({ period: GetCustomDatevAvailableDocumentsParameterPeriod }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetCustomDatevAvailableDocumentsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostCustomDatevDownloadDocument = typeof post_PostCustomDatevDownloadDocument;
export const post_PostCustomDatevDownloadDocument = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/custom/datev/download-document"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostCustomDatevDownloadDocumentRequestBody },
  responses: { 200: PostCustomDatevDownloadDocumentPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostCustomDatevEmployeesEmployeeIdDownloadDocument = typeof post_PostCustomDatevEmployeesEmployeeIdDownloadDocument;
export const post_PostCustomDatevEmployeesEmployeeIdDownloadDocument = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/custom/datev/employees/{employee_id}/download-document"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ employee_id: PostCustomDatevEmployeesEmployeeIdDownloadDocumentParameterEmployeeId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostCustomDatevEmployeesEmployeeIdDownloadDocumentRequestBody },
  responses: { 200: PostCustomDatevEmployeesEmployeeIdDownloadDocumentPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostCustomDatevEmployeesEmployeeIdEauRequests = typeof post_PostCustomDatevEmployeesEmployeeIdEauRequests;
export const post_PostCustomDatevEmployeesEmployeeIdEauRequests = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/custom/datev/employees/{employee_id}/eau-requests"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ employee_id: PostCustomDatevEmployeesEmployeeIdEauRequestsParameterEmployeeId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostCustomDatevEmployeesEmployeeIdEauRequestsRequestBody },
  responses: { 200: PostCustomDatevEmployeesEmployeeIdEauRequestsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type put_PutCustomDatevEmployeesEmployeeIdPreparePayroll = typeof put_PutCustomDatevEmployeesEmployeeIdPreparePayroll;
export const put_PutCustomDatevEmployeesEmployeeIdPreparePayroll = {
  method: /* @__PURE__ */ z.literal("PUT"),
  path: /* @__PURE__ */ z.literal("/custom/datev/employees/{employee_id}/prepare-payroll"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ employee_id: PutCustomDatevEmployeesEmployeeIdPreparePayrollParameterEmployeeId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PutCustomDatevEmployeesEmployeeIdPreparePayrollRequestBody },
  responses: { 200: PutCustomDatevEmployeesEmployeeIdPreparePayrollPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type put_PutCustomDatevEmployeesEmployeeIdCompensations = typeof put_PutCustomDatevEmployeesEmployeeIdCompensations;
export const put_PutCustomDatevEmployeesEmployeeIdCompensations = {
  method: /* @__PURE__ */ z.literal("PUT"),
  path: /* @__PURE__ */ z.literal("/custom/datev/employees/{employee_id}/compensations"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ employee_id: PutCustomDatevEmployeesEmployeeIdCompensationsParameterEmployeeId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PutCustomDatevEmployeesEmployeeIdCompensationsRequestBody },
  responses: { 200: PutCustomDatevEmployeesEmployeeIdCompensationsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetCustomDatevCheckWritePermission = typeof get_GetCustomDatevCheckWritePermission;
export const get_GetCustomDatevCheckWritePermission = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/custom/datev/check-write-permission"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetCustomDatevCheckWritePermissionPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type get_GetCustomDatevDataPushes = typeof get_GetCustomDatevDataPushes;
export const get_GetCustomDatevDataPushes = {
  method: /* @__PURE__ */ z.literal("GET"),
  path: /* @__PURE__ */ z.literal("/custom/datev/data-pushes"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }) },
  responses: { 200: GetCustomDatevDataPushesPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostCustomDatevPushDataGeneral = typeof post_PostCustomDatevPushDataGeneral;
export const post_PostCustomDatevPushDataGeneral = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/custom/datev/push-data/general"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostCustomDatevPushDataGeneralRequestBody },
  responses: { 200: PostCustomDatevPushDataGeneralPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostCustomDatevPushDataPayroll = typeof post_PostCustomDatevPushDataPayroll;
export const post_PostCustomDatevPushDataPayroll = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/custom/datev/push-data/payroll"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostCustomDatevPushDataPayrollRequestBody },
  responses: { 200: PostCustomDatevPushDataPayrollPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostCustomSilaeEmployeesEmployeeIdPayrollSupplements = typeof post_PostCustomSilaeEmployeesEmployeeIdPayrollSupplements;
export const post_PostCustomSilaeEmployeesEmployeeIdPayrollSupplements = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/custom/silae/employees/{employee_id}/payroll-supplements"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ employee_id: PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsParameterEmployeeId }), header: /* @__PURE__ */ z.strictObject({ "X-Integration-Id": z.string() }), body: PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsRequestBody },
  responses: { 200: PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsPositiveResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

export type post_PostAiApplyJobFeedsBulkImport = typeof post_PostAiApplyJobFeedsBulkImport;
export const post_PostAiApplyJobFeedsBulkImport = {
  method: /* @__PURE__ */ z.literal("POST"),
  path: /* @__PURE__ */ z.literal("/ai-apply/job-feeds/{job_feed_id}/bulk-import"),
  requestFormat: /* @__PURE__ */ z.literal("json"),
  responseFormat: /* @__PURE__ */ z.literal("json"),
  parameters: { path: /* @__PURE__ */ z.strictObject({ job_feed_id: z.string() }), body: /* @__PURE__ */ z.string() },
  responses: { 200: BulkImportResponse, default: /* @__PURE__ */ z.strictObject({ status: z.literal("error"), error: z.strictObject({ code: z.enum(["PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT"]).nullable(), title: z.string().nullable(), message: z.string(), log_url: z.url().nullable() }) }) },
};

// </Endpoints>

  
     // <EndpointByMethod>
     export const EndpointByMethod = {
     get: {
           "/check-api-key": get_GetCheckApiKey,
"/integrations/{integration_id}": get_GetIntegrationsIntegrationId,
"/integrations/{integration_id}/integration-fields": get_GetIntegrationsIntegrationIdIntegrationFields,
"/integrations/{integration_id}/custom-fields": get_GetIntegrationsIntegrationIdCustomFields,
"/tools/{category}": get_GetToolsCategory,
"/hris/employees": get_GetHrisEmployees,
"/hris/employees/form": get_GetHrisEmployeesForm,
"/hris/employee-document-categories": get_GetHrisEmployeeDocumentCategories,
"/hris/teams": get_GetHrisTeams,
"/hris/groups": get_GetHrisGroups,
"/hris/employments": get_GetHrisEmployments,
"/hris/locations": get_GetHrisLocations,
"/hris/absence-types": get_GetHrisAbsenceTypes,
"/hris/time-off-balances": get_GetHrisTimeOffBalances,
"/hris/absences": get_GetHrisAbsences,
"/hris/legal-entities": get_GetHrisLegalEntities,
"/hris/timesheets": get_GetHrisTimesheets,
"/hris/performance-review-cycles": get_GetHrisPerformanceReviewCycles,
"/hris/performance-reviews": get_GetHrisPerformanceReviews,
"/hris/skills": get_GetHrisSkills,
"/hris/employee-skill-assignments": get_GetHrisEmployeeSkillAssignments,
"/hris/staffing-entities": get_GetHrisStaffingEntities,
"/ats/applications": get_GetAtsApplications,
"/ats/applications/{application_id}/attachments": get_GetAtsApplicationsApplicationIdAttachments,
"/ats/candidates": get_GetAtsCandidates,
"/ats/candidates/{candidate_id}/attachments": get_GetAtsCandidatesCandidateIdAttachments,
"/ats/tags": get_GetAtsTags,
"/ats/application-stages": get_GetAtsApplicationStages,
"/ats/jobs": get_GetAtsJobs,
"/ats/users": get_GetAtsUsers,
"/ats/roles": get_GetAtsRoles,
"/ats/offers": get_GetAtsOffers,
"/ats/rejection-reasons": get_GetAtsRejectionReasons,
"/ats/interviews": get_GetAtsInterviews,
"/ats/actions/ats_create_candidate": get_GetAtsActionsAtsCreateCandidate,
"/ats/actions/ats_create_application": get_GetAtsActionsAtsCreateApplication,
"/ats/actions/ats_add_application_attachment": get_GetAtsActionsAtsAddApplicationAttachment,
"/ats/actions/ats_add_candidate_attachment": get_GetAtsActionsAtsAddCandidateAttachment,
"/assessment/packages": get_GetAssessmentPackages,
"/assessment/orders": get_GetAssessmentOrders,
"/assessment/orders/open": get_GetAssessmentOrdersOpen,
"/lms/users": get_GetLmsUsers,
"/lms/course-progressions": get_GetLmsCourseProgressions,
"/lms/courses": get_GetLmsCourses,
"/lms/courses/bulk/{task_id}": get_GetLmsCoursesBulkTaskId,
"/lms/skills": get_GetLmsSkills,
"/ai-apply/career-sites": get_GetAiApplyCareerSites,
"/ai-apply/postings": get_GetAiApplyPostings,
"/ai-apply/applications": get_GetAiApplyApplications,
"/ai-apply/unified-api/jobs": get_GetAiApplyUnifiedApiJobs,
"/ai-apply/job-feeds": get_GetAiApplyJobFeeds,
"/connect/integration-by-token/{token}": get_GetConnectIntegrationByTokenToken,
"/custom/datev/system-information": get_GetCustomDatevSystemInformation,
"/custom/datev/check-eau-permission": get_GetCustomDatevCheckEauPermission,
"/custom/datev/eau-requests/{eau_id}": get_GetCustomDatevEauRequestsEauId,
"/custom/datev/check-document-permission": get_GetCustomDatevCheckDocumentPermission,
"/custom/datev/available-documents": get_GetCustomDatevAvailableDocuments,
"/custom/datev/check-write-permission": get_GetCustomDatevCheckWritePermission,
"/custom/datev/data-pushes": get_GetCustomDatevDataPushes
         },
post: {
           "/force-sync": post_PostForceSync,
"/passthrough/{tool}/{api}": post_PostPassthroughToolApi,
"/integrations/{integration_id}/relink": post_PostIntegrationsIntegrationIdRelink,
"/integrations/{integration_id}/setup-link": post_PostIntegrationsIntegrationIdSetupLink,
"/hris/provisioning-groups/{group_id}/diff": post_PostHrisProvisioningGroupsGroupIdDiff,
"/hris/provisioning-groups/{group_id}/setup-links": post_PostHrisProvisioningGroupsGroupIdSetupLinks,
"/hris/employees": post_PostHrisEmployees,
"/hris/employees/form": post_PostHrisEmployeesForm,
"/hris/employees/{employee_id}/documents": post_PostHrisEmployeesEmployeeIdDocuments,
"/hris/absences": post_PostHrisAbsences,
"/hris/skills": post_PostHrisSkills,
"/hris/employee-skill-assignments": post_PostHrisEmployeeSkillAssignments,
"/ats/applications/{application_id}/result-links": post_PostAtsApplicationsApplicationIdResultLinks,
"/ats/applications/{application_id}/notes": post_PostAtsApplicationsApplicationIdNotes,
"/ats/applications/{application_id}/attachments": post_PostAtsApplicationsApplicationIdAttachments,
"/ats/applications/{application_id}/reject": post_PostAtsApplicationsApplicationIdReject,
"/ats/applications/{application_id}/interviews": post_PostAtsApplicationsApplicationIdInterviews,
"/ats/candidates": post_PostAtsCandidates,
"/ats/candidates/{candidate_id}/attachments": post_PostAtsCandidatesCandidateIdAttachments,
"/ats/candidates/{candidate_id}/result-links": post_PostAtsCandidatesCandidateIdResultLinks,
"/ats/candidates/{candidate_id}/tags": post_PostAtsCandidatesCandidateIdTags,
"/ats/jobs/{job_id}/applications": post_PostAtsJobsJobIdApplications,
"/ats/import-tracked-application": post_PostAtsImportTrackedApplication,
"/ats/custom/avionte/synced-jobs": post_PostAtsCustomAvionteSyncedJobs,
"/lms/course-progressions": post_PostLmsCourseProgressions,
"/lms/course-progressions/{course_progression_id}/complete": post_PostLmsCourseProgressionsCourseProgressionIdComplete,
"/lms/courses/bulk": post_PostLmsCoursesBulk,
"/lms/courses/{course_id}/deactivate": post_PostLmsCoursesCourseIdDeactivate,
"/ai-apply/career-sites": post_PostAiApplyCareerSites,
"/ai-apply/postings": post_PostAiApplyPostings,
"/ai-apply/postings/{posting_id}/inquire": post_PostAiApplyPostingsPostingIdInquire,
"/ai-apply/apply": post_PostAiApplyApply,
"/ai-apply/unified-api/jobs/{job_id}/applications": post_PostAiApplyUnifiedApiJobsJobIdApplications,
"/ai-apply/job-feeds": post_PostAiApplyJobFeeds,
"/connect/create-link": post_PostConnectCreateLink,
"/connect/activate-integration": post_PostConnectActivateIntegration,
"/custom/datev/passthrough": post_PostCustomDatevPassthrough,
"/custom/datev/download-document": post_PostCustomDatevDownloadDocument,
"/custom/datev/employees/{employee_id}/download-document": post_PostCustomDatevEmployeesEmployeeIdDownloadDocument,
"/custom/datev/employees/{employee_id}/eau-requests": post_PostCustomDatevEmployeesEmployeeIdEauRequests,
"/custom/datev/push-data/general": post_PostCustomDatevPushDataGeneral,
"/custom/datev/push-data/payroll": post_PostCustomDatevPushDataPayroll,
"/custom/silae/employees/{employee_id}/payroll-supplements": post_PostCustomSilaeEmployeesEmployeeIdPayrollSupplements,
"/ai-apply/job-feeds/{job_feed_id}/bulk-import": post_PostAiApplyJobFeedsBulkImport
         },
delete: {
           "/integrations/{integration_id}": delete_DeleteIntegrationsIntegrationId,
"/hris/absences/{absence_id}": delete_DeleteHrisAbsencesAbsenceId,
"/hris/skills/{skill_id}": delete_DeleteHrisSkillsSkillId,
"/hris/employee-skill-assignments/{employee_skill_assignment_id}": delete_DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId,
"/ats/candidates/{candidate_id}/tags": delete_DeleteAtsCandidatesCandidateIdTags,
"/ats/custom/avionte/synced-jobs/{job_remote_id}": delete_DeleteAtsCustomAvionteSyncedJobsJobRemoteId
         },
put: {
           "/integrations/{integration_id}/enabled": put_PutIntegrationsIntegrationIdEnabled,
"/integrations/{integration_id}/custom-fields/{custom_field_id}": put_PutIntegrationsIntegrationIdCustomFieldsCustomFieldId,
"/ats/applications/{application_id}/stage": put_PutAtsApplicationsApplicationIdStage,
"/assessment/packages": put_PutAssessmentPackages,
"/assessment/orders/{assessment_order_id}/result": put_PutAssessmentOrdersAssessmentOrderIdResult,
"/custom/datev/employees/{employee_id}/prepare-payroll": put_PutCustomDatevEmployeesEmployeeIdPreparePayroll,
"/custom/datev/employees/{employee_id}/compensations": put_PutCustomDatevEmployeesEmployeeIdCompensations
         },
patch: {
           "/integrations/{integration_id}/integration-fields/{integration_field_id}": patch_PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldId,
"/hris/employees/{employee_id}": patch_PatchHrisEmployeesEmployeeId,
"/hris/skills/{skill_id}": patch_PatchHrisSkillsSkillId,
"/hris/employee-skill-assignments/{employee_skill_assignment_id}": patch_PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId,
"/ats/applications/{application_id}/interviews": patch_PatchAtsApplicationsApplicationIdInterviews
         }
     }
     export type EndpointByMethod = typeof EndpointByMethod;
     // </EndpointByMethod>
     

    // <EndpointByMethod.Shorthands>
    export type GetEndpoints = EndpointByMethod["get"]
export type PostEndpoints = EndpointByMethod["post"]
export type DeleteEndpoints = EndpointByMethod["delete"]
export type PutEndpoints = EndpointByMethod["put"]
export type PatchEndpoints = EndpointByMethod["patch"]
    // </EndpointByMethod.Shorthands>
    
  
// <ApiClientTypes>
export type EndpointParameters = {
  body?: unknown;
  query?: unknown;
  header?: unknown;
  path?: unknown;
  cookie?: unknown;
};

export type MutationMethod = "post" | "put" | "patch" | "delete";
export type Method = "get" | "head" | "options" | "trace" | MutationMethod;

export type RequestFormat = "json" | "form-data" | "form-url" | "binary" | "text";
export type ResponseFormat = "json" | "sse";
export type SecurityRequirements = readonly (readonly string[])[];


    // <EndpointRequestFormats>
    /** Non-json request body encodings; missing entries default to `"json"`. */
    export const endpointRequestFormats = {
    
    } as Partial<{ [M in keyof EndpointByMethod]: Partial<{ [P in keyof EndpointByMethod[M]]: RequestFormat }> }>;
    // </EndpointRequestFormats>
    

    // <EndpointParameterStyles>
    export type ParameterSerialization = { style: string; explode: boolean; allowReserved: boolean };
    export type EndpointParameterStyles = Partial<Record<"query" | "path" | "header" | "cookie", Record<string, ParameterSerialization>>>;
    /** OpenAPI parameter styles used by the built-in encoders. */
    export const endpointParameterStyles = {"post":{"/force-sync":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/passthrough/{tool}/{api}":{"path":{"tool":{"style":"simple","explode":false,"allowReserved":false},"api":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/integrations/{integration_id}/relink":{"path":{"integration_id":{"style":"simple","explode":false,"allowReserved":false}}},"/integrations/{integration_id}/setup-link":{"path":{"integration_id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/provisioning-groups/{group_id}/diff":{"path":{"group_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/provisioning-groups/{group_id}/setup-links":{"path":{"group_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employees":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employees/form":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employees/{employee_id}/documents":{"path":{"employee_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/absences":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/skills":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employee-skill-assignments":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/applications/{application_id}/result-links":{"path":{"application_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/applications/{application_id}/notes":{"path":{"application_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/applications/{application_id}/attachments":{"path":{"application_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/applications/{application_id}/reject":{"path":{"application_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/applications/{application_id}/interviews":{"path":{"application_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/candidates":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/candidates/{candidate_id}/attachments":{"path":{"candidate_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/candidates/{candidate_id}/result-links":{"path":{"candidate_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/candidates/{candidate_id}/tags":{"path":{"candidate_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/jobs/{job_id}/applications":{"path":{"job_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/import-tracked-application":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/custom/avionte/synced-jobs":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/lms/course-progressions":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/lms/course-progressions/{course_progression_id}/complete":{"path":{"course_progression_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/lms/courses/bulk":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/lms/courses/{course_id}/deactivate":{"path":{"course_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ai-apply/postings/{posting_id}/inquire":{"path":{"posting_id":{"style":"simple","explode":false,"allowReserved":false}}},"/ai-apply/unified-api/jobs/{job_id}/applications":{"path":{"job_id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/passthrough":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/download-document":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/employees/{employee_id}/download-document":{"path":{"employee_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/employees/{employee_id}/eau-requests":{"path":{"employee_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/push-data/general":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/push-data/payroll":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/silae/employees/{employee_id}/payroll-supplements":{"path":{"employee_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ai-apply/job-feeds/{job_feed_id}/bulk-import":{"path":{"job_feed_id":{"style":"simple","explode":false,"allowReserved":false}}}},"delete":{"/integrations/{integration_id}":{"path":{"integration_id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/absences/{absence_id}":{"path":{"absence_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/skills/{skill_id}":{"path":{"skill_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employee-skill-assignments/{employee_skill_assignment_id}":{"path":{"employee_skill_assignment_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/candidates/{candidate_id}/tags":{"path":{"candidate_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/custom/avionte/synced-jobs/{job_remote_id}":{"path":{"job_remote_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}}},"get":{"/integrations/{integration_id}":{"path":{"integration_id":{"style":"simple","explode":false,"allowReserved":false}}},"/integrations/{integration_id}/integration-fields":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false}},"path":{"integration_id":{"style":"simple","explode":false,"allowReserved":false}}},"/integrations/{integration_id}/custom-fields":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false}},"path":{"integration_id":{"style":"simple","explode":false,"allowReserved":false}}},"/tools/{category}":{"path":{"category":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employees":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"employment_status":{"style":"form","explode":true,"allowReserved":false},"employment_statuses":{"style":"form","explode":true,"allowReserved":false},"group_ids":{"style":"form","explode":true,"allowReserved":false},"legal_entity_ids":{"style":"form","explode":true,"allowReserved":false},"work_location_ids":{"style":"form","explode":true,"allowReserved":false},"work_emails":{"style":"form","explode":true,"allowReserved":false},"personal_emails":{"style":"form","explode":true,"allowReserved":false},"custom_fields":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employees/form":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employee-document-categories":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/teams":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/groups":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"types":{"style":"form","explode":true,"allowReserved":false},"name_contains":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employments":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/locations":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"name_contains":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/absence-types":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/time-off-balances":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"employee_id":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/absences":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"date_from":{"style":"form","explode":true,"allowReserved":false},"date_until":{"style":"form","explode":true,"allowReserved":false},"type_ids":{"style":"form","explode":true,"allowReserved":false},"employee_id":{"style":"form","explode":true,"allowReserved":false},"time_from":{"style":"form","explode":true,"allowReserved":false},"time_until":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/legal-entities":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"name_contains":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/timesheets":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"employee_id":{"style":"form","explode":true,"allowReserved":false},"started_before":{"style":"form","explode":true,"allowReserved":false},"started_after":{"style":"form","explode":true,"allowReserved":false},"ended_before":{"style":"form","explode":true,"allowReserved":false},"ended_after":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/performance-review-cycles":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/performance-reviews":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"types":{"style":"form","explode":true,"allowReserved":false},"review_cycle_ids":{"style":"form","explode":true,"allowReserved":false},"reviewee_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/skills":{"query":{"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"name_contains":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employee-skill-assignments":{"query":{"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"employee_ids":{"style":"form","explode":true,"allowReserved":false},"skill_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/staffing-entities":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"model_types":{"style":"form","explode":true,"allowReserved":false},"statuses":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/applications":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"outcome":{"style":"form","explode":true,"allowReserved":false},"outcomes":{"style":"form","explode":true,"allowReserved":false},"job_ids":{"style":"form","explode":true,"allowReserved":false},"job_remote_ids":{"style":"form","explode":true,"allowReserved":false},"current_stage_ids":{"style":"form","explode":true,"allowReserved":false},"remote_created_after":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/applications/{application_id}/attachments":{"path":{"application_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/candidates":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"email":{"style":"form","explode":true,"allowReserved":false},"job_ids":{"style":"form","explode":true,"allowReserved":false},"first_name":{"style":"form","explode":true,"allowReserved":false},"last_name":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/candidates/{candidate_id}/attachments":{"path":{"candidate_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/tags":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/application-stages":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/jobs":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"job_codes":{"style":"form","explode":true,"allowReserved":false},"post_url":{"style":"form","explode":true,"allowReserved":false},"status":{"style":"form","explode":true,"allowReserved":false},"statuses":{"style":"form","explode":true,"allowReserved":false},"employment_types":{"style":"form","explode":true,"allowReserved":false},"visibilities":{"style":"form","explode":true,"allowReserved":false},"remote_created_after":{"style":"form","explode":true,"allowReserved":false},"name_contains":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/users":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"emails":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/roles":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"scopes":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/offers":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/rejection-reasons":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/interviews":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"job_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/actions/ats_create_candidate":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/actions/ats_create_application":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/actions/ats_add_application_attachment":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/actions/ats_add_candidate_attachment":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/assessment/packages":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/assessment/orders":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"statuses":{"style":"form","explode":true,"allowReserved":false},"created_after":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/assessment/orders/open":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/lms/users":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"work_emails":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/lms/course-progressions":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"user_ids":{"style":"form","explode":true,"allowReserved":false},"course_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/lms/courses":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/lms/courses/bulk/{task_id}":{"path":{"task_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/lms/skills":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"updated_after":{"style":"form","explode":true,"allowReserved":false},"include_deleted":{"style":"form","explode":true,"allowReserved":false},"ignore_unsupported_filters":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ai-apply/career-sites":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false}}},"/ai-apply/postings":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"career_site_ids":{"style":"form","explode":true,"allowReserved":false},"job_codes":{"style":"form","explode":true,"allowReserved":false}}},"/ai-apply/applications":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"job_posting_ids":{"style":"form","explode":true,"allowReserved":false}}},"/ai-apply/unified-api/jobs":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false},"remote_ids":{"style":"form","explode":true,"allowReserved":false},"job_codes":{"style":"form","explode":true,"allowReserved":false},"career_site_ids":{"style":"form","explode":true,"allowReserved":false}}},"/ai-apply/job-feeds":{"query":{"cursor":{"style":"form","explode":true,"allowReserved":false},"page_size":{"style":"form","explode":true,"allowReserved":false},"ids":{"style":"form","explode":true,"allowReserved":false}}},"/connect/integration-by-token/{token}":{"path":{"token":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/system-information":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/check-eau-permission":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/eau-requests/{eau_id}":{"path":{"eau_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/check-document-permission":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/available-documents":{"query":{"period":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/check-write-permission":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/data-pushes":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}}},"put":{"/integrations/{integration_id}/enabled":{"path":{"integration_id":{"style":"simple","explode":false,"allowReserved":false}}},"/integrations/{integration_id}/custom-fields/{custom_field_id}":{"path":{"integration_id":{"style":"simple","explode":false,"allowReserved":false},"custom_field_id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/applications/{application_id}/stage":{"path":{"application_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/assessment/packages":{"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/assessment/orders/{assessment_order_id}/result":{"path":{"assessment_order_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/employees/{employee_id}/prepare-payroll":{"path":{"employee_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/custom/datev/employees/{employee_id}/compensations":{"path":{"employee_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}}},"patch":{"/integrations/{integration_id}/integration-fields/{integration_field_id}":{"path":{"integration_id":{"style":"simple","explode":false,"allowReserved":false},"integration_field_id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employees/{employee_id}":{"path":{"employee_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/skills/{skill_id}":{"path":{"skill_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/hris/employee-skill-assignments/{employee_skill_assignment_id}":{"path":{"employee_skill_assignment_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}},"/ats/applications/{application_id}/interviews":{"path":{"application_id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Integration-Id":{"style":"simple","explode":false,"allowReserved":false}}}}} as Partial<Record<string, Partial<Record<string, EndpointParameterStyles>>>>;
    // </EndpointParameterStyles>
    

    // <EndpointResponseFormats>
    /** Non-json response body modes; missing entries default to `"json"`. SSE skips JSON parse + output validation. */
    export const endpointResponseFormats = {
    
    } as Partial<{ [M in keyof EndpointByMethod]: Partial<{ [P in keyof EndpointByMethod[M]]: ResponseFormat }> }>;
    // </EndpointResponseFormats>
    

    // <EndpointSecurityRequirements>
    /** OpenAPI security requirements applied when an endpoint has no explicit entry. */
    export const defaultSecurityRequirements = [["ApiKey"]] as SecurityRequirements;
    /** Endpoint-specific security requirements that differ from the default. */
    export const endpointSecurityRequirements = {
    
    } as Partial<{ [M in keyof EndpointByMethod]: Partial<{ [P in keyof EndpointByMethod[M]]: SecurityRequirements }> }>;
    // </EndpointSecurityRequirements>
    

export type DefaultEndpoint = {
  parameters?: EndpointParameters | undefined;
  responses?: Record<string, unknown>;
  responseHeaders?: Record<string, unknown>;
};

export type Endpoint<TConfig extends DefaultEndpoint = DefaultEndpoint> = {
  operationId: string;
  method: Method;
  path: string;
  requestFormat: RequestFormat;
  responseFormat: ResponseFormat;
  parameters?: TConfig["parameters"];
  meta: {
    alias: string;
    hasParameters: boolean;
    areParametersRequired: boolean;
  };
  responses?: TConfig["responses"];
  responseHeaders?: TConfig["responseHeaders"]
};

/**
 * Minimal response surface used by ApiClient — avoids depending on the DOM `Response`
 * global (helpful for Node without DOM lib). Structural typing accepts fetch Response.
 */
export interface FetcherResponse {
  ok: boolean;
  status: number;
  statusText: string;
  headers: {
    get(name: string): string | null;
    getSetCookie?: () => string[];
  };
  /** Present on fetch Response; used for SSE / streaming bodies. */
  body?: ReadableStream<Uint8Array> | null;
  json(): Promise<unknown>;
  text(): Promise<string>;
  arrayBuffer(): Promise<ArrayBuffer>;
  clone(): FetcherResponse;
}

export interface Fetcher {
    decodePathParams?: (path: string, pathParams: unknown, styles?: Record<string, ParameterSerialization>) => string
  encodeSearchParams?: (searchParams: unknown, styles?: Record<string, ParameterSerialization>) => URLSearchParams | undefined
  /** Merge cookie params into request headers (default: Cookie header). */
  encodeCookies?: (cookies: unknown, headers: Headers) => void
    //
    fetch: (input: {
      method: Method;
      url: URL;
      urlSearchParams?: URLSearchParams | undefined;
      parameters?: EndpointParameters | undefined;
      path: string;
      /** How to encode `parameters.body` (from OpenAPI requestBody content type). */
      requestFormat: RequestFormat;
      /** OpenAPI parameter serialization metadata for the current endpoint. */
      parameterStyles?: EndpointParameterStyles;
      /** OpenAPI security requirements for this operation. Empty means no credentials are required. */
      security?: SecurityRequirements;
      overrides?: RequestInit;
      throwOnStatusError?: boolean
    }) => Promise<FetcherResponse>;
    parseResponseData?: (response: FetcherResponse) => Promise<unknown>
}

export const successStatusCodes = [200,201,202,203,204,205,206,207,208,226,300,301,302,303,304,305,306,307,308] as const;
export type SuccessStatusCode = typeof successStatusCodes[number];

export const errorStatusCodes = [400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,421,422,423,424,425,426,428,429,431,451,500,501,502,503,504,505,506,507,508,510,511] as const;
export type ErrorStatusCode = typeof errorStatusCodes[number];

// Taken from https://github.com/unjs/fetchdts/blob/ec4eaeab5d287116171fc1efd61f4a1ad34e4609/src/fetch.ts#L3
export interface TypedHeaders<TypedHeaderValues = unknown> extends Omit<Headers, 'append' | 'delete' | 'get' | 'getSetCookie' | 'has' | 'set' | 'forEach'> {
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/append) */
  append: <Name extends Extract<keyof TypedHeaderValues, string> | string & {}> (name: Name, value: Lowercase<Name> extends keyof TypedHeaderValues ? TypedHeaderValues[Lowercase<Name>] : string) => void
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/delete) */
  delete: <Name extends Extract<keyof TypedHeaderValues, string> | string & {}> (name: Name) => void
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/get) */
  get: <Name extends Extract<keyof TypedHeaderValues, string> | string & {}> (name: Name) => (Lowercase<Name> extends keyof TypedHeaderValues ? TypedHeaderValues[Lowercase<Name>] : string) | null
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/getSetCookie) */
  getSetCookie: () => string[]
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/has) */
  has: <Name extends Extract<keyof TypedHeaderValues, string> | string & {}> (name: Name) => boolean
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/set) */
  set: <Name extends Extract<keyof TypedHeaderValues, string> | string & {}> (name: Name, value: Lowercase<Name> extends keyof TypedHeaderValues ? TypedHeaderValues[Lowercase<Name>] : string) => void
  forEach: (callbackfn: (value: TypedHeaderValues[keyof TypedHeaderValues] | string & {}, key: Extract<keyof TypedHeaderValues, string> | string & {}, parent: TypedHeaders<TypedHeaderValues>) => void, thisArg?: unknown) => void
}

/** @see https://developer.mozilla.org/en-US/docs/Web/API/Response */
export interface TypedSuccessResponse<TSuccess, TStatusCode, THeaders> extends Omit<FetcherResponse, "ok" | "status" | "json" | "headers"> {
  ok: true;
  status: TStatusCode;
  headers: never extends THeaders ? FetcherResponse["headers"] : TypedHeaders<THeaders>;
  data: TSuccess;
  /** [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/API/Response/json) */
  json: () => Promise<TSuccess>;
}

/** @see https://developer.mozilla.org/en-US/docs/Web/API/Response */
export interface TypedErrorResponse<TData, TStatusCode, THeaders> extends Omit<FetcherResponse, "ok" | "status" | "json" | "headers"> {
  ok: false;
  status: TStatusCode;
  headers: never extends THeaders ? FetcherResponse["headers"] : TypedHeaders<THeaders>;
  data: TData;
  /** [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/API/Response/json) */
  json: () => Promise<TData>;
}

type StatusCodeFromKey<TKey> = TKey extends `${infer TStatusCode extends number}`
  ? TStatusCode
  : TKey extends number
    ? TKey
    : never;

export type TypedApiResponse<TAllResponses = {}, THeaders = {}> = {
  [K in keyof TAllResponses]: StatusCodeFromKey<K> extends infer TStatusCode extends number
    ? TStatusCode extends SuccessStatusCode
      ? TypedSuccessResponse<TAllResponses[K], TStatusCode, K extends keyof THeaders ? THeaders[K] : never>
      : TypedErrorResponse<TAllResponses[K], TStatusCode, K extends keyof THeaders ? THeaders[K] : never>
    : never;
}[keyof TAllResponses];

type OptionalUndefinedKeys<T> = {
  [K in keyof T as undefined extends T[K] ? never : K]: T[K];
} & {
  [K in keyof T as undefined extends T[K] ? K : never]?: Exclude<T[K], undefined>;
};
export type InferSchemaValue<T> = T extends z.ZodType ? z.infer<T> : T extends (...args: never[]) => unknown ? T : T extends object ? { [K in keyof T]: InferSchemaValue<T[K]> } : T;
type InferSchemaInputRaw<T> = T extends z.ZodType ? z.input<T> : T extends (...args: never[]) => unknown ? T : T extends object ? { [K in keyof T]: InferSchemaInputRaw<T[K]> } : T;
type InferSchemaInput<T> = OptionalUndefinedKeys<InferSchemaInputRaw<T>>;

export type SafeApiResponse<TEndpoint> = TEndpoint extends { responses: infer TResponses }
  ? TResponses extends Record<string | number, unknown>
    ? TypedApiResponse<InferSchemaValue<TResponses>, TEndpoint extends { responseHeaders: infer THeaders } ? InferSchemaValue<THeaders> : never>
    : never
  : never

export type InferResponseByStatus<TEndpoint, TStatusCode> = Extract<SafeApiResponse<TEndpoint>, { status: TStatusCode }>

/**
 * Success-body payload — InferSchemaValue only on success statuses.
 * Filter with extends {} like the old Extract { data: {} } so unknown bodies (e.g. 304) drop out.
 */
export type InferSuccessData<TEndpoint> = TEndpoint extends { responses: infer TResponses }
  ? {
      [K in keyof TResponses]: StatusCodeFromKey<K> extends infer TStatusCode extends number
        ? TStatusCode extends SuccessStatusCode
          ? Extract<InferSchemaValue<TResponses[K]>, {}>
          : never
        : never;
    }[keyof TResponses]
  : never;

type RequiredKeys<T> = {
  [P in keyof T]-?: undefined extends T[P] ? never : P;
}[keyof T];

type MaybeOptionalArg<T> = RequiredKeys<T> extends never ? [config?: T] : [config: T];
type NotNever<T> = [T] extends [never] ? false : true;

export type ApiQueryOptions = {
  /** Override whether a generated TanStack Query consumes TanStack Query's AbortSignal. */
  consumeQuerySignal?: boolean;
};

/** Call options merged onto inferred endpoint parameters. */
type ApiRequestOptions = {
  overrides?: RequestInit;
  queryOptions?: ApiQueryOptions;
  withResponse?: boolean;
  throwOnStatusError?: boolean;
  validate?: ValidateSide;
};

/** Parameter bag for an endpoint + request options. */
export type ApiCallParams<TEndpoint> = TEndpoint extends { parameters: infer UParams }
  ? NotNever<InferSchemaInput<UParams>> extends true
    ? InferSchemaInput<UParams> & ApiRequestOptions
    : ApiRequestOptions
  : ApiRequestOptions;

/** Resolve response type from withResponse flag on the call config. */
export type ApiCallResult<TEndpoint, TParams> = TParams extends { withResponse: true }
  ? SafeApiResponse<TEndpoint>
  : InferSuccessData<TEndpoint>;

export type ValidateSide = "none" | "input" | "output" | "both";
export type OnValidate = (ctx: {
  side: "input" | "output";
  method: string;
  path: string;
  schema: unknown;
  value: unknown;
}) => unknown | Promise<unknown>;

// </ApiClientTypes>

// <TypedStatusError>
export class TypedStatusError<TData = unknown> extends Error {
  response: TypedErrorResponse<TData, ErrorStatusCode, unknown>;
  status: number;
  constructor(response: TypedErrorResponse<TData, ErrorStatusCode, unknown>) {
    super(`HTTP ${response.status}: ${response.statusText}`);
    this.name = 'TypedStatusError';
    this.response = response;
    this.status = response.status;
  }
}
// </TypedStatusError>


// <ValidateHelpers>
const defaultParse = (schema: unknown, value: unknown): unknown => {
  return (schema as { parse: (v: unknown) => unknown }).parse(value);
};

const runValidate = async (ctx: {
  side: "input" | "output";
  method: string;
  path: string;
  schema: unknown;
  value: unknown;
  onValidate?: OnValidate;
}): Promise<unknown> => {
  if (ctx.onValidate) return ctx.onValidate(ctx);
  return defaultParse(ctx.schema, ctx.value);
};
// </ValidateHelpers>



// <ApiClient>
const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (value === null || typeof value !== "object") return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
};

export class ApiClient {
  baseUrl: string = "";
  successStatusCodes = successStatusCodes;
  errorStatusCodes = errorStatusCodes;
  validate: ValidateSide = "both";
  onValidate?: OnValidate;

  constructor(
    public fetcher: Fetcher,
    options?: { validate?: ValidateSide; onValidate?: OnValidate },
  ) {
    if (options?.validate !== undefined) this.validate = options.validate;
    if (options?.onValidate) this.onValidate = options.onValidate;
  }

  setBaseUrl(baseUrl: string) {
    this.baseUrl = baseUrl;
    return this;
  }

  setValidate(validate: ValidateSide) {
    this.validate = validate;
    return this;
  }

  setOnValidate(onValidate: OnValidate | undefined) {
    if (onValidate === undefined) {
      delete this.onValidate;
    } else {
      this.onValidate = onValidate;
    }
    return this;
  }

  /**
   * Replace path parameters in URL
   * Supports both OpenAPI format {param} and Express format :param
   */
  defaultDecodePathParams = (url: string, params: unknown, styles?: Record<string, ParameterSerialization>): string => {
    const record = (params ?? {}) as Record<string, unknown>;
    const encode = (value: unknown) => encodeURIComponent(String(value));
    const serialize = (key: string, value: unknown): string => {
      const parameterStyle = styles?.[key];
      const style = parameterStyle?.style ?? "simple";
      const explode = parameterStyle?.explode ?? false;
      if (style === "label") {
        if (Array.isArray(value)) return "." + value.filter((item) => item != null).map(encode).join(explode ? "." : ",");
        if (isPlainObject(value)) {
          const entries = Object.entries(value as Record<string, unknown>).filter(([, item]) => item != null);
          return "." + (explode ? entries.map(([name, item]) => encode(name) + "=" + encode(item)).join(".") : entries.flatMap(([name, item]) => [encode(name), encode(item)]).join(","));
        }
        return "." + encode(value);
      }
      if (style === "matrix") {
        if (Array.isArray(value)) return explode ? value.filter((item) => item != null).map((item) => ";" + key + "=" + encode(item)).join("") : ";" + key + "=" + value.filter((item) => item != null).map(encode).join(",");
        if (isPlainObject(value)) {
          const entries = Object.entries(value as Record<string, unknown>).filter(([, item]) => item != null);
          return explode ? entries.map(([name, item]) => ";" + encode(name) + "=" + encode(item)).join("") : ";" + key + "=" + entries.flatMap(([name, item]) => [encode(name), encode(item)]).join(",");
        }
        return ";" + key + "=" + encode(value);
      }
      if (Array.isArray(value)) return value.filter((item) => item != null).map(encode).join(",");
      if (isPlainObject(value)) {
        return Object.entries(value as Record<string, unknown>)
          .filter(([, item]) => item != null)
          .map(([name, item]) => explode ? encode(name) + "=" + encode(item) : [encode(name), encode(item)])
          .flat()
          .join(",");
      }
      return encode(value);
    };
    return url
      .replace(/{([^}]+)}/g, (_, key: string) =>
        record[key] != null ? serialize(key, record[key]) : `{${key}}`,
      )
      .replace(/:([a-zA-Z0-9_]+)/g, (_, key: string) =>
        record[key] != null ? serialize(key, record[key]) : `:${key}`,
      );
  }

  /** Uses URLSearchParams, skips null/undefined values */
  defaultEncodeSearchParams = (queryParams: unknown, styles?: Record<string, ParameterSerialization>): URLSearchParams | undefined => {
    if (!queryParams || typeof queryParams !== "object") return;

    const searchParams = new URLSearchParams();
    const rawEntries: Array<{ key: string; value: string; allowReserved: boolean }> = [];
    const append = (key: string, value: unknown, allowReserved = false) => {
      const stringValue = String(value);
      searchParams.append(key, stringValue);
      rawEntries.push({ key, value: stringValue, allowReserved });
    };
    const encodeQueryComponent = (value: string, allowReserved: boolean) => {
      const encoded = encodeURIComponent(value);
      return allowReserved
        ? encoded.replace(/%3A|%2F|%3F|%40|%21|%24|%26|%27|%28|%29|%2A|%2B|%2C|%3B|%3D|%5B|%5D/gi, (part) => decodeURIComponent(part))
        : encoded;
    };
    Object.defineProperty(searchParams, "toString", {
      value: () => rawEntries.map(({ key, value, allowReserved }) => `${encodeQueryComponent(key, false)}=${encodeQueryComponent(value, allowReserved)}`).join("&"),
    });
    Object.entries(queryParams as Record<string, unknown>).forEach(([key, value]) => {
      if (value != null) {
        // Skip null/undefined values
        const parameterStyle = styles?.[key];
        const style = parameterStyle?.style ?? "form";
        const explode = parameterStyle?.explode ?? true;
        const allowReserved = parameterStyle?.allowReserved === true;
        if (Array.isArray(value)) {
          if (style === "spaceDelimited") append(key, value.filter((item) => item != null).map(String).join(" "), allowReserved);
          else if (style === "pipeDelimited") append(key, value.filter((item) => item != null).map(String).join("|"), allowReserved);
          else if (explode) value.forEach((val) => val != null && append(key, val, allowReserved));
          else append(key, value.filter((item) => item != null).map(String).join(","), allowReserved);
        } else if (isPlainObject(value)) {
          const entries = Object.entries(value as Record<string, unknown>).filter(([, nestedValue]) => nestedValue != null);
          if (style === "deepObject") {
            for (const [nestedKey, nestedValue] of entries) {
              if (Array.isArray(nestedValue)) nestedValue.forEach((item) => item != null && append(`${key}[${nestedKey}]`, item, allowReserved));
              else append(`${key}[${nestedKey}]`, nestedValue, allowReserved);
            }
          } else if (explode) {
            for (const [nestedKey, nestedValue] of entries) {
              if (Array.isArray(nestedValue)) nestedValue.forEach((item) => item != null && append(nestedKey, item, allowReserved));
              else append(nestedKey, nestedValue, allowReserved);
            }
          } else {
            append(key, entries.flatMap(([nestedKey, nestedValue]) => [nestedKey, ...(Array.isArray(nestedValue) ? nestedValue : [nestedValue])]).map(String).join(","), allowReserved);
          }
        } else {
          append(key, value, allowReserved);
        }
      }
    });

    return searchParams;
  }

  /** Append cookie params as a Cookie header (or merge into existing). */
  defaultEncodeCookies = (cookies: unknown, headers: Headers): void => {
    if (!cookies || typeof cookies !== "object") return;
    const parts = Object.entries(cookies as Record<string, unknown>)
      .filter(([, value]) => value != null)
      .map(([key, value]) => `${key}=${String(value)}`);
    if (!parts.length) return;
    const existing = headers.get("cookie");
    headers.set("cookie", existing ? `${existing}; ${parts.join("; ")}` : parts.join("; "));
  }

  defaultParseResponseData = async (response: FetcherResponse): Promise<unknown> => {
    const contentType = response.headers.get("content-type") ?? "";
    const normalizedContentType = contentType.toLowerCase();
    if (normalizedContentType.includes("text/event-stream")) {
      return response.body ?? null;
    }
    if (normalizedContentType.startsWith("text/")) {
      return (await response.text())
    }

    if (normalizedContentType.startsWith("application/octet-stream")) {
      return new Blob([await response.arrayBuffer()])
    }

    if (
      normalizedContentType.includes("application/json") ||
      (normalizedContentType.includes("application/") && normalizedContentType.includes("json")) ||
      normalizedContentType === "*/*"
      ) {
      try {
        return await response.json();
      } catch {
        return undefined
      }
    }

    return
  }

  // <ApiClient.get>
    get<Path extends keyof GetEndpoints, TEndpoint extends GetEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    get<Path extends keyof GetEndpoints, TEndpoint extends GetEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    get<Path extends keyof GetEndpoints>(
      path: Path,
      ...params: [config?: unknown]
    ): Promise<unknown> {
        return this.request("get", path, params[0] as never) as Promise<unknown>;
    }
    // </ApiClient.get>
    
// <ApiClient.post>
    post<Path extends keyof PostEndpoints, TEndpoint extends PostEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    post<Path extends keyof PostEndpoints, TEndpoint extends PostEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    post<Path extends keyof PostEndpoints>(
      path: Path,
      ...params: [config?: unknown]
    ): Promise<unknown> {
        return this.request("post", path, params[0] as never) as Promise<unknown>;
    }
    // </ApiClient.post>
    
// <ApiClient.delete>
    delete<Path extends keyof DeleteEndpoints, TEndpoint extends DeleteEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    delete<Path extends keyof DeleteEndpoints, TEndpoint extends DeleteEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    delete<Path extends keyof DeleteEndpoints>(
      path: Path,
      ...params: [config?: unknown]
    ): Promise<unknown> {
        return this.request("delete", path, params[0] as never) as Promise<unknown>;
    }
    // </ApiClient.delete>
    
// <ApiClient.put>
    put<Path extends keyof PutEndpoints, TEndpoint extends PutEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    put<Path extends keyof PutEndpoints, TEndpoint extends PutEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    put<Path extends keyof PutEndpoints>(
      path: Path,
      ...params: [config?: unknown]
    ): Promise<unknown> {
        return this.request("put", path, params[0] as never) as Promise<unknown>;
    }
    // </ApiClient.put>
    
// <ApiClient.patch>
    patch<Path extends keyof PatchEndpoints, TEndpoint extends PatchEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    patch<Path extends keyof PatchEndpoints, TEndpoint extends PatchEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    patch<Path extends keyof PatchEndpoints>(
      path: Path,
      ...params: [config?: unknown]
    ): Promise<unknown> {
        return this.request("patch", path, params[0] as never) as Promise<unknown>;
    }
    // </ApiClient.patch>
    

    // <ApiClient.request>
    /**
     * Generic request method with full type-safety for any endpoint
     */
    request<
      TMethod extends keyof EndpointByMethod,
      TPath extends keyof EndpointByMethod[TMethod],
      TEndpoint extends EndpointByMethod[TMethod][TPath]
    >(
      method: TMethod,
      path: TPath,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    request<
      TMethod extends keyof EndpointByMethod,
      TPath extends keyof EndpointByMethod[TMethod],
      TEndpoint extends EndpointByMethod[TMethod][TPath]
    >(
      method: TMethod,
      path: TPath,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    request<
      TMethod extends keyof EndpointByMethod,
      TPath extends keyof EndpointByMethod[TMethod],
      TEndpoint extends EndpointByMethod[TMethod][TPath]
    >(
      method: TMethod,
      path: TPath,
      ...params: [config?: unknown]
    ): Promise<unknown> {
      return (async () => {
      const requestParams = params[0] as
        | (EndpointParameters & {
            overrides?: RequestInit;
            queryOptions?: ApiQueryOptions;
            withResponse?: boolean;
            throwOnStatusError?: boolean;
            validate?: ValidateSide;
          })
        | undefined;
      const withResponse = requestParams?.withResponse;
      const throwOnStatusError = requestParams?.throwOnStatusError ?? (withResponse ? false : true);
      let overrides = requestParams?.overrides;
      const validateSide: ValidateSide = requestParams?.validate ?? this.validate;

      const parametersToSend: EndpointParameters = {};
      if (requestParams?.body !== undefined) parametersToSend.body = requestParams.body;
      if (requestParams?.query !== undefined) parametersToSend.query = requestParams.query;
      if (requestParams?.header !== undefined) parametersToSend.header = requestParams.header;
      if (requestParams?.path !== undefined) parametersToSend.path = requestParams.path;
      if (requestParams?.cookie !== undefined) parametersToSend.cookie = requestParams.cookie;

      type RuntimeEndpoint = {
        parameters?: Partial<Record<"body" | "query" | "header" | "path" | "cookie", unknown>>;
        responses?: Record<string, unknown>;
      };
      const endpointSchema = EndpointByMethod[method][path] as RuntimeEndpoint;
      const shouldValidateInput = validateSide === "input" || validateSide === "both";
      if (shouldValidateInput && endpointSchema.parameters) {
        const paramSchema = endpointSchema.parameters;
        for (const key of ["body", "query", "header", "path", "cookie"] as const) {
          const schema = paramSchema[key];
          const value = parametersToSend[key];
          if (schema !== undefined && value !== undefined) {
            parametersToSend[key] = await runValidate({
              side: "input",
              method: String(method),
              path: String(path),
              schema,
              value,
              ...(this.onValidate ? { onValidate: this.onValidate } : {}),
            });
          }
        }
      }

      const resolvedPath = (this.fetcher.decodePathParams ?? this.defaultDecodePathParams)(
        this.baseUrl + (path as string),
        parametersToSend.path ?? {},
        endpointParameterStyles[method]?.[path]?.path,
      );
      const url = new URL(resolvedPath);
      const urlSearchParams = (this.fetcher.encodeSearchParams ?? this.defaultEncodeSearchParams)(
        parametersToSend.query,
        endpointParameterStyles[method]?.[path]?.query,
      );

      if (parametersToSend.cookie) {
        const headers = new Headers((overrides as RequestInit | undefined)?.headers);
        (this.fetcher.encodeCookies ?? this.defaultEncodeCookies)(parametersToSend.cookie, headers);
        overrides = { ...overrides, headers };
      }

      const parameterStyles = endpointParameterStyles[method]?.[path as string];
      const response = await this.fetcher.fetch({
        method: method,
        path: (path as string),
        url,
        ...(urlSearchParams ? { urlSearchParams } : {}),
        ...(Object.keys(parametersToSend).length ? { parameters: parametersToSend } : {}),
        requestFormat: endpointRequestFormats[method]?.[path] ?? "json",
        ...(parameterStyles ? { parameterStyles } : {}),
        security: endpointSecurityRequirements[method]?.[path] ?? defaultSecurityRequirements,
        ...(overrides ? { overrides } : {}),
        throwOnStatusError
      });
          const responseFormat = endpointResponseFormats[method]?.[path] ?? "json";
          let data =
            responseFormat === "sse"
              ? (response.body ?? null)
              : await (this.fetcher.parseResponseData ?? this.defaultParseResponseData)(response);
          const shouldValidateOutput = validateSide === "output" || validateSide === "both";
          if (
            shouldValidateOutput &&
            responseFormat !== "sse" &&
            (response.ok || !(errorStatusCodes as readonly number[]).includes(response.status)) &&
            endpointSchema?.responses
          ) {
            const responseSchema =
              endpointSchema.responses[String(response.status)] ??
              endpointSchema.responses[String(Math.floor(response.status / 100)) + "xx"] ??
              endpointSchema.responses[String(Math.floor(response.status / 100)) + "XX"] ??
              endpointSchema.responses["default"];
            if (responseSchema) {
              data = await runValidate({
                side: "output",
                method: String(method),
                path: String(path),
                schema: responseSchema,
                value: data,
                ...(this.onValidate ? { onValidate: this.onValidate } : {}),
              });
            }
          }
          const typedResponse = Object.assign(response, {
            data: data,
            json: () => Promise.resolve(data)
          }) as SafeApiResponse<TEndpoint>;

          if (throwOnStatusError && (errorStatusCodes as readonly number[]).includes(response.status)) {
            throw new TypedStatusError(typedResponse as TypedErrorResponse<unknown, ErrorStatusCode, unknown>);
          }

          return withResponse ? typedResponse : data;
      })()
    }
    // </ApiClient.request>
}

export function createApiClient(
  fetcher: Fetcher,
  baseUrl?: string,
  options?: { validate?: ValidateSide; onValidate?: OnValidate },
) {
  return new ApiClient(fetcher, options).setBaseUrl(baseUrl ?? "");
}


/**
 Example usage:
 const api = createApiClient((method, url, params) =>
   fetch(url, { method, body: JSON.stringify(params) }).then((res) => res.json()),
 );
 api.get("/users").then((users) => console.log(users));
 api.post("/users", { body: { name: "John" } }).then((user) => console.log(user));
 api.put("/users/:id", { path: { id: 1 }, body: { name: "John" } }).then((user) => console.log(user));

 // With error handling
 const result = await api.get("/users/{id}", { path: { id: "123" }, withResponse: true });
 if (result.ok) {
   // Access data directly
   const user = result.data;
   console.log(user);

   // Or use the json() method for compatibility
   const userFromJson = await result.json();
   console.log(userFromJson);
 } else {
   const error = result.data;
   console.error(`Error ${result.status}:`, error);
 }
*/

// </ApiClient>

  