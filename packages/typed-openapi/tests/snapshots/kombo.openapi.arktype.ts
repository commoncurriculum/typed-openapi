
  import { type } from "arktype";

// <Schemas>
let __moduleSchemas: any;
const __schemas = /* @__PURE__ */ (() => (__moduleSchemas = type.module({
  GetCheckApiKeyPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { environment_id: /* @__PURE__ */ type("string"), customer_id: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" },
  PostForceSyncPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { already_queued: /* @__PURE__ */ type("boolean"), sync_id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("FULL", "DELTA"), "+": "reject" }, "+": "reject" },
  PostForceSyncRequestBody: { type: /* @__PURE__ */ type.enumerated("FULL", "DELTA"), "+": "reject" },
  PostPassthroughToolApiParameterTool: /* @__PURE__ */ type("string"),
  PostPassthroughToolApiParameterApi: /* @__PURE__ */ type("string"),
  PostPassthroughToolApiPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { url: /* @__PURE__ */ type("string.url"), status: /* @__PURE__ */ type("number.integer"), headers: { "[string]": [[/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("string").array()], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type("string").array().allows(data)].filter(Boolean).length === 1] }, "data?": /* @__PURE__ */ type("unknown"), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostPassthroughToolApiRequestBody: { method: /* @__PURE__ */ type.enumerated("GET", "POST", "DELETE", "PUT", "PATCH"), path: /* @__PURE__ */ type("string"), "headers?": { "[string]": /* @__PURE__ */ type("string") }, "params?": { "[string]": /* @__PURE__ */ type("string") }, "data?": /* @__PURE__ */ type("unknown"), "response_as_base64?": /* @__PURE__ */ type("boolean"), "multipart_form_data?": /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string"), value: [[/* @__PURE__ */ type("string"), "|", { name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), "+": "reject" }], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject").allows(data)].filter(Boolean).length === 1], "+": "reject" }).array(), "api_options?": { "[string]": /* @__PURE__ */ type("string") }, "+": "reject" },
  DeleteIntegrationsIntegrationIdParameterIntegrationId: /* @__PURE__ */ type("string"),
  DeleteIntegrationsIntegrationIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" },
  DeleteIntegrationsIntegrationIdRequestBody: { "+": "reject" },
  GetIntegrationsIntegrationIdParameterIntegrationId: /* @__PURE__ */ type("string"),
  GetIntegrationsIntegrationIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), tool: { id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), internal_label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), logo_url: /* @__PURE__ */ type("string.url"), icon_url: /* @__PURE__ */ type("string.url"), "+": "reject" }, category: /* @__PURE__ */ type.enumerated("HRIS", "ATS", "ASSESSMENT", "LMS"), status: /* @__PURE__ */ type.enumerated("ACTIVE", "INVALID", "INACTIVE"), setup_status: /* @__PURE__ */ type.enumerated("INCOMPLETE", "FINAL_SYNC_PENDING", "COMPLETED"), end_user: { organization_name: /* @__PURE__ */ type("string"), creator_email: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), origin_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, scope_config: { id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, data_expired_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), created_at: /* @__PURE__ */ type("string.date"), beta: /* @__PURE__ */ type("boolean"), read_models: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), is_available: /* @__PURE__ */ type("boolean"), coverage_status: /* @__PURE__ */ type.enumerated("SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"), scope_config_setting: /* @__PURE__ */ type.enumerated("ENABLED", "DISABLED", "OPTIONAL"), opted_out_by_customer: /* @__PURE__ */ type("boolean"), fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), is_available: /* @__PURE__ */ type("boolean"), coverage_status: /* @__PURE__ */ type.enumerated("SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"), scope_config_setting: /* @__PURE__ */ type.enumerated("ENABLED", "DISABLED", "OPTIONAL"), opted_out_by_customer: /* @__PURE__ */ type("boolean"), "+": "reject" }).array(), "+": "reject" }).array(), write_actions: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), is_available: /* @__PURE__ */ type("boolean"), coverage_status: /* @__PURE__ */ type.enumerated("SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"), scope_config_setting: /* @__PURE__ */ type.enumerated("ENABLED", "DISABLED", "OPTIONAL"), opted_out_by_customer: /* @__PURE__ */ type("boolean"), fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), is_available: /* @__PURE__ */ type("boolean"), coverage_status: /* @__PURE__ */ type.enumerated("SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PutIntegrationsIntegrationIdEnabledParameterIntegrationId: /* @__PURE__ */ type("string"),
  PutIntegrationsIntegrationIdEnabledPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" },
  PutIntegrationsIntegrationIdEnabledRequestBody: { value: /* @__PURE__ */ type("boolean"), "+": "reject" },
  PostIntegrationsIntegrationIdRelinkParameterIntegrationId: /* @__PURE__ */ type("string"),
  PostIntegrationsIntegrationIdRelinkPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { link: /* @__PURE__ */ type("string.url"), "+": "reject" }, "+": "reject" },
  PostIntegrationsIntegrationIdRelinkRequestBody: { language: /* @__PURE__ */ type.enumerated("en", "de", "fr", "it", "es").or(/* @__PURE__ */ type("null")), "scope_config_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), link_type: /* @__PURE__ */ type.enumerated("EMBEDDED", "MAGIC_LINK"), "+": "reject" },
  PostIntegrationsIntegrationIdSetupLinkParameterIntegrationId: /* @__PURE__ */ type("string"),
  PostIntegrationsIntegrationIdSetupLinkPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { link: /* @__PURE__ */ type("string.url"), "+": "reject" }, "+": "reject" },
  PostIntegrationsIntegrationIdSetupLinkRequestBody: { language: /* @__PURE__ */ type.enumerated("en", "de", "fr", "it", "es").or(/* @__PURE__ */ type("null")), link_type: /* @__PURE__ */ type.enumerated("EMBEDDED", "MAGIC_LINK"), "+": "reject" },
  GetIntegrationsIntegrationIdIntegrationFieldsParameterIntegrationId: /* @__PURE__ */ type("string"),
  GetIntegrationsIntegrationIdIntegrationFieldsParameterCursor: /* @__PURE__ */ type("string"),
  GetIntegrationsIntegrationIdIntegrationFieldsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 2000"),
  GetIntegrationsIntegrationIdIntegrationFieldsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), model: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), is_passthrough_enabled: /* @__PURE__ */ type("boolean"), is_writable: /* @__PURE__ */ type("false"), "+": "reject" }).array(), next_cursor: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationId: /* @__PURE__ */ type("string"),
  PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationFieldId: /* @__PURE__ */ type("string"),
  PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), model: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), is_passthrough_enabled: /* @__PURE__ */ type("boolean"), is_writable: /* @__PURE__ */ type("false"), "+": "reject" }, "+": "reject" },
  PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdRequestBody: { enable_passthrough: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), "+": "reject" },
  GetIntegrationsIntegrationIdCustomFieldsParameterIntegrationId: /* @__PURE__ */ type("string"),
  GetIntegrationsIntegrationIdCustomFieldsParameterCursor: /* @__PURE__ */ type("string"),
  GetIntegrationsIntegrationIdCustomFieldsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetIntegrationsIntegrationIdCustomFieldsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), integration_field: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), model: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), next_cursor: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterIntegrationId: /* @__PURE__ */ type("string"),
  PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterCustomFieldId: /* @__PURE__ */ type("string"),
  PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), integration_field: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), model: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdRequestBody: { integration_field_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" },
  GetToolsCategoryParameterCategory: /* @__PURE__ */ type.enumerated("hris", "ats", "assessment", "lms"),
  GetToolsCategoryPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { tools: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), internal_label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), assets: { logo_url: /* @__PURE__ */ type("string"), icon_url: /* @__PURE__ */ type("string"), icon_black_url: /* @__PURE__ */ type("string"), "+": "reject" }, paid_api_details_markdown: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), fast_track_details_markdown: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), partner_only_details_markdown: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), connection_guide_url: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), coverage: { read_models: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), coverage_status: /* @__PURE__ */ type.enumerated("SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"), fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), coverage_status: /* @__PURE__ */ type.enumerated("SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"), "+": "reject" }).array(), "+": "reject" }).array(), write_actions: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), coverage_status: /* @__PURE__ */ type.enumerated("SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"), fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), coverage_status: /* @__PURE__ */ type.enumerated("SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"), "+": "reject" }).array(), "+": "reject" }).array(), features: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), coverage_status: /* @__PURE__ */ type.enumerated("SUPPORTED", "UNSUPPORTED", "NOT_IMPLEMENTED", "UNKNOWN"), "+": "reject" }).array(), "+": "reject" }, "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostHrisProvisioningGroupsGroupIdDiffParameterGroupId: /* @__PURE__ */ type("string"),
  PostHrisProvisioningGroupsGroupIdDiffPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { users: { to_provision: /* @__PURE__ */ type({ email: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), employee: { "id?": /* @__PURE__ */ type("string"), "remote_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "first_name?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "last_name?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "groups?": /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "avatar?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "work_location_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "legal_entity_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }).array(), to_deprovision: /* @__PURE__ */ type({ origin_id: /* @__PURE__ */ type("string"), email: /* @__PURE__ */ type("string.email"), "+": "reject" }).array(), already_provisioned: /* @__PURE__ */ type({ origin_id: /* @__PURE__ */ type("string"), email: /* @__PURE__ */ type("string.email"), employee: { "id?": /* @__PURE__ */ type("string"), "remote_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "first_name?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "last_name?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "groups?": /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "avatar?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "work_location_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "legal_entity_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }).array(), "+": "reject" }, "+": "reject" }, "+": "reject" },
  PostHrisProvisioningGroupsGroupIdDiffRequestBody: { provisioned_users: /* @__PURE__ */ type({ origin_id: /* @__PURE__ */ type("string"), email: /* @__PURE__ */ type("string.email"), "+": "reject" }).array(), options: { employee_fields: /* @__PURE__ */ type.enumerated("id", "remote_id", "first_name", "last_name", "groups", "avatar", "work_location_id", "legal_entity_id").array(), "+": "reject" }, "+": "reject" },
  PostHrisProvisioningGroupsGroupIdSetupLinksParameterGroupId: /* @__PURE__ */ type("string"),
  PostHrisProvisioningGroupsGroupIdSetupLinksPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { url: /* @__PURE__ */ type("string.url"), expires_at: /* @__PURE__ */ type("string.date"), "+": "reject" }, "+": "reject" },
  PostHrisProvisioningGroupsGroupIdSetupLinksRequestBody: { language: /* @__PURE__ */ type.enumerated("en", "de", "fr", "it", "es").or(/* @__PURE__ */ type("null")), "+": "reject" },
  GetHrisEmployeesParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisEmployeesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisEmployeesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisEmployeesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisEmployeesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisEmployeesParameterIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeesParameterEmploymentStatus: /* @__PURE__ */ type.enumerated("ACTIVE", "PENDING", "INACTIVE", "LEAVE"),
  GetHrisEmployeesParameterEmploymentStatuses: /* @__PURE__ */ type("string"),
  GetHrisEmployeesParameterGroupIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeesParameterLegalEntityIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeesParameterWorkLocationIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeesParameterWorkEmails: /* @__PURE__ */ type("string"),
  GetHrisEmployeesParameterPersonalEmails: /* @__PURE__ */ type("string"),
  GetHrisEmployeesParameterCustomFields: /* @__PURE__ */ type("string"),
  GetHrisEmployeesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), employee_number: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), nationality: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), display_full_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "work_email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), "personal_email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), mobile_phone_number: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), ssn: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), tax_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "gender?": [/* @__PURE__ */ type.enumerated("MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "ethnicity?": [/* @__PURE__ */ type.enumerated("WHITE", "ASIAN", "HISPANIC_LATINO", "HAWAIIAN", "NATIVE_AMERICAN", "BLACK_AFRICAN_AMERICAN", "MULTIPLE_ETHNICITIES", "DECLINE_TO_SPECIFY"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "marital_status?": [/* @__PURE__ */ type.enumerated("SINGLE", "MARRIED", "DOMESTIC_PARTNERSHIP", "WIDOWED", "DIVORCED", "SEPARATED", "NOT_MARRIED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "employment_status?": [/* @__PURE__ */ type.enumerated("ACTIVE", "PENDING", "INACTIVE", "LEAVE"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "employment_type?": [/* @__PURE__ */ type.enumerated("FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], weekly_hours: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), avatar: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), work_location_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), legal_entity_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), manager_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "home_address?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "bank_accounts?": /* @__PURE__ */ type({ "iban?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "bic?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "account_number?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "holder_name?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "bank_name?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "domestic_bank_routing?": /* @__PURE__ */ type({ number: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("GB_SORT_CODE", "DE_BANKLEITZAHL", "US_ABA_ROUTING_TRANSIT_NUMBER", "CA_ROUTING_NUMBER", "AU_BSB_CODE", "FR_RIB").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), date_of_birth: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), start_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), termination_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), employments: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), employee_id: /* @__PURE__ */ type("string"), job_title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), pay_rate: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "pay_period?": [/* @__PURE__ */ type.enumerated("HOUR", "DAY", "WEEK", "TWO_WEEKS", "HALF_MONTH", "MONTH", "TWO_MONTHS", "QUARTER", "HALF_YEAR", "YEAR"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "pay_frequency?": [/* @__PURE__ */ type.enumerated("DAILY", "WEEKLY", "BIWEEKLY", "MONTHLY", "SEMIMONTHLY", "QUARTERLY", "SEMIANNUALLY", "ANNUALLY", "PRO_RATA"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "employment_type?": [/* @__PURE__ */ type.enumerated("FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], pay_currency: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), effective_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).array(), time_off_balances: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), employee_id: /* @__PURE__ */ type("string"), type_id: /* @__PURE__ */ type("string"), balance: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), balance_unit: /* @__PURE__ */ type.enumerated("HOURS", "DAYS").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), used: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), used_unit: /* @__PURE__ */ type.enumerated("HOURS", "DAYS").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), manager: /* @__PURE__ */ type({ first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), display_full_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), id: /* @__PURE__ */ type("string"), employee_number: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "work_email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string"), "employment_status?": [/* @__PURE__ */ type.enumerated("ACTIVE", "PENDING", "INACTIVE", "LEAVE"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], termination_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), groups: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type.enumerated("DEPARTMENT", "TEAM", "COST_CENTER").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), legal_entity: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "address?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), teams: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type.enumerated("DEPARTMENT", "TEAM", "COST_CENTER").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), work_location: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "address?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostHrisEmployeesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), employee_number: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), nationality: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), display_full_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "work_email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), "personal_email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), mobile_phone_number: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), ssn: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), tax_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "gender?": [/* @__PURE__ */ type.enumerated("MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "ethnicity?": [/* @__PURE__ */ type.enumerated("WHITE", "ASIAN", "HISPANIC_LATINO", "HAWAIIAN", "NATIVE_AMERICAN", "BLACK_AFRICAN_AMERICAN", "MULTIPLE_ETHNICITIES", "DECLINE_TO_SPECIFY"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "marital_status?": [/* @__PURE__ */ type.enumerated("SINGLE", "MARRIED", "DOMESTIC_PARTNERSHIP", "WIDOWED", "DIVORCED", "SEPARATED", "NOT_MARRIED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "employment_status?": [/* @__PURE__ */ type.enumerated("ACTIVE", "PENDING", "INACTIVE", "LEAVE"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "employment_type?": [/* @__PURE__ */ type.enumerated("FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], weekly_hours: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), avatar: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), work_location_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), legal_entity_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), manager_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "home_address?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "bank_accounts?": /* @__PURE__ */ type({ "iban?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "bic?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "account_number?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "holder_name?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "bank_name?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "domestic_bank_routing?": /* @__PURE__ */ type({ number: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("GB_SORT_CODE", "DE_BANKLEITZAHL", "US_ABA_ROUTING_TRANSIT_NUMBER", "CA_ROUTING_NUMBER", "AU_BSB_CODE", "FR_RIB").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), date_of_birth: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), start_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), termination_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostHrisEmployeesRequestBody: { first_name: /* @__PURE__ */ type("string"), last_name: /* @__PURE__ */ type("string"), "work_email?": /* @__PURE__ */ type("string.email"), "gender?": /* @__PURE__ */ type.enumerated("MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED"), "job_title?": /* @__PURE__ */ type("string"), "home_address?": { "street_1?": /* @__PURE__ */ type("string"), "street_2?": /* @__PURE__ */ type("string"), "city?": /* @__PURE__ */ type("string"), "state?": /* @__PURE__ */ type("string"), "zip_code?": /* @__PURE__ */ type("string"), "country?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[A-Z]{2}$").test(s)), "+": "reject" }, "date_of_birth?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "mobile_phone_number?": /* @__PURE__ */ type("string"), "home_phone_number?": /* @__PURE__ */ type("string"), "nationality?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[A-Z]{2}$").test(s)), "start_date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "legal_entity_id?": /* @__PURE__ */ type("string"), "location_id?": /* @__PURE__ */ type("string"), "remote_fields?": { "humaans?": { "employee?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "hibob?": { "employee?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "sympa?": { "GenericNewHire?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "silae?": { "siret?": /* @__PURE__ */ type("string"), "employee?": { "[string]": /* @__PURE__ */ type("unknown") }, "employment?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "peoplehr?": { "job_role_effective_date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "department?": /* @__PURE__ */ type("string"), "+": "reject" }, "zohopeople?": { "employee_id?": /* @__PURE__ */ type("string >= 1"), "+": "reject" }, "workday?": { "job_requisition_id?": /* @__PURE__ */ type("string"), "position_id?": /* @__PURE__ */ type("string"), "ssn?": /* @__PURE__ */ type("string"), "bank_account?": { iban: /* @__PURE__ */ type("string"), bic: /* @__PURE__ */ type("string"), bank_name: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "deel?": { candidate_id: /* @__PURE__ */ type("string"), candidate_link: /* @__PURE__ */ type("string"), "+": "reject" }, "bamboohr?": { "employee?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "oracle?": { group_id: /* @__PURE__ */ type("string"), department_id: /* @__PURE__ */ type("string"), "+": "reject" }, "adpworkforcenow?": { onboarding_template_code: /* @__PURE__ */ type("string"), applicant_payroll_profile_group_code: /* @__PURE__ */ type("string"), "manager_position_id?": /* @__PURE__ */ type("string"), "home_organization_unit_code?": /* @__PURE__ */ type("string"), "personal_email?": /* @__PURE__ */ type("string"), "+": "reject" }, "azuread?": { password: /* @__PURE__ */ type("string"), "+": "reject" }, "paycor?": { paygroupRemoteId: /* @__PURE__ */ type("string"), departmentRemoteId: /* @__PURE__ */ type("string"), "+": "reject" }, "planday?": { department_remote_id: /* @__PURE__ */ type("string"), "+": "reject" }, "dayforce?": { social_security_number: /* @__PURE__ */ type("string"), pay_type: /* @__PURE__ */ type("string"), pay_class: /* @__PURE__ */ type("string"), pay_group: /* @__PURE__ */ type("string"), base_rate: /* @__PURE__ */ type("number"), role: /* @__PURE__ */ type("string"), location: /* @__PURE__ */ type("string"), department: /* @__PURE__ */ type("string"), job: /* @__PURE__ */ type("string"), country: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" },
  Schema1: { "[string]": [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'text'"), "min_length?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max_length?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "reg_exp?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'number'"), "min?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'date'"), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'single_select'"), options: [{ type: /* @__PURE__ */ type("'inline'"), entries: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "unified_value?": /* @__PURE__ */ type("string"), remote_id: [[/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("number")], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type("number").allows(data)].filter(Boolean).length === 1], "+": "reject" }).array(), "+": "reject" }, "|", { type: /* @__PURE__ */ type("'referenced'"), link: /* @__PURE__ */ type("string"), "+": "reject" }], "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'multi_select'"), "min_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), options: [{ type: /* @__PURE__ */ type("'inline'"), entries: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "unified_value?": /* @__PURE__ */ type("string"), remote_id: [[/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("number")], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type("number").allows(data)].filter(Boolean).length === 1], "+": "reject" }).array(), "+": "reject" }, "|", { type: /* @__PURE__ */ type("'referenced'"), link: /* @__PURE__ */ type("string"), "+": "reject" }], "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'checkbox'"), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'object'"), properties: "Schema1", "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'array'"), item_type: "Schema2", "min_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'file'"), file_restrictions: { accepted_mime_types: /* @__PURE__ */ type("string").array(), "max_file_size?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }]]]]]]]] },
  Schema2: [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'text'"), "min_length?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max_length?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "reg_exp?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'number'"), "min?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'date'"), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'single_select'"), options: [{ type: /* @__PURE__ */ type("'inline'"), entries: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "unified_value?": /* @__PURE__ */ type("string"), remote_id: [[/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("number")], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type("number").allows(data)].filter(Boolean).length === 1], "+": "reject" }).array(), "+": "reject" }, "|", { type: /* @__PURE__ */ type("'referenced'"), link: /* @__PURE__ */ type("string"), "+": "reject" }], "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'multi_select'"), "min_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), options: [{ type: /* @__PURE__ */ type("'inline'"), entries: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "unified_value?": /* @__PURE__ */ type("string"), remote_id: [[/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("number")], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type("number").allows(data)].filter(Boolean).length === 1], "+": "reject" }).array(), "+": "reject" }, "|", { type: /* @__PURE__ */ type("'referenced'"), link: /* @__PURE__ */ type("string"), "+": "reject" }], "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'checkbox'"), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'object'"), properties: "Schema1", "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'array'"), item_type: "Schema2", "min_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'file'"), file_restrictions: { accepted_mime_types: /* @__PURE__ */ type("string").array(), "max_file_size?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }]]]]]]]],
  GetHrisEmployeesFormPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { properties: { "[string]": [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'text'"), "min_length?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max_length?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "reg_exp?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'number'"), "min?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'date'"), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'single_select'"), options: [{ type: /* @__PURE__ */ type("'inline'"), entries: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "unified_value?": /* @__PURE__ */ type("string"), remote_id: [[/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("number")], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type("number").allows(data)].filter(Boolean).length === 1], "+": "reject" }).array(), "+": "reject" }, "|", { type: /* @__PURE__ */ type("'referenced'"), link: /* @__PURE__ */ type("string"), "+": "reject" }], "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'multi_select'"), "min_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), options: [{ type: /* @__PURE__ */ type("'inline'"), entries: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "unified_value?": /* @__PURE__ */ type("string"), remote_id: [[/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("number")], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type("number").allows(data)].filter(Boolean).length === 1], "+": "reject" }).array(), "+": "reject" }, "|", { type: /* @__PURE__ */ type("'referenced'"), link: /* @__PURE__ */ type("string"), "+": "reject" }], "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'checkbox'"), "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'object'"), properties: "Schema1", "+": "reject" }, "|", [{ label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'array'"), item_type: "Schema2", "min_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "max_items?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { label: /* @__PURE__ */ type("string"), required: /* @__PURE__ */ type("boolean"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "unified_key?": /* @__PURE__ */ type.enumerated("first_name", "last_name", "date_of_birth", "gender", "home_address.city", "home_address.country", "home_address.state", "home_address.street_1", "home_address.street_2", "home_address.zip_code", "job_title", "legal_entity_id", "location_id", "mobile_phone_number", "home_phone_number", "nationality", "start_date", "work_email", "private_email", "yearly_salary").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'file'"), file_restrictions: { accepted_mime_types: /* @__PURE__ */ type("string").array(), "max_file_size?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }]]]]]]]] }, "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostHrisEmployeesFormPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), prehire: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  Schema6: "Schema4[]",
  Schema4: [[/* @__PURE__ */ type("string"), "|", [/* @__PURE__ */ type("number"), "|", [/* @__PURE__ */ type("boolean"), "|", ["Schema5", "|", "Schema6"]]]], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type("number").allows(data), /* @__PURE__ */ type("boolean").allows(data), __moduleSchemas.Schema5.allows(data), __moduleSchemas.Schema6.allows(data)].filter(Boolean).length === 1],
  Schema5: { "[string]": "Schema4" },
  Schema3: { "[string]": "Schema4" },
  PostHrisEmployeesFormRequestBody: { properties: "Schema3", "+": "reject" },
  PatchHrisEmployeesEmployeeIdParameterEmployeeId: /* @__PURE__ */ type("string"),
  PatchHrisEmployeesEmployeeIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), employee_number: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), nationality: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), display_full_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "work_email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), "personal_email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), mobile_phone_number: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), ssn: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), tax_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "gender?": [/* @__PURE__ */ type.enumerated("MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "ethnicity?": [/* @__PURE__ */ type.enumerated("WHITE", "ASIAN", "HISPANIC_LATINO", "HAWAIIAN", "NATIVE_AMERICAN", "BLACK_AFRICAN_AMERICAN", "MULTIPLE_ETHNICITIES", "DECLINE_TO_SPECIFY"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "marital_status?": [/* @__PURE__ */ type.enumerated("SINGLE", "MARRIED", "DOMESTIC_PARTNERSHIP", "WIDOWED", "DIVORCED", "SEPARATED", "NOT_MARRIED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "employment_status?": [/* @__PURE__ */ type.enumerated("ACTIVE", "PENDING", "INACTIVE", "LEAVE"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "employment_type?": [/* @__PURE__ */ type.enumerated("FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], weekly_hours: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), avatar: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), work_location_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), legal_entity_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), manager_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "home_address?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "bank_accounts?": /* @__PURE__ */ type({ "iban?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "bic?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "account_number?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "holder_name?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "bank_name?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "domestic_bank_routing?": /* @__PURE__ */ type({ number: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("GB_SORT_CODE", "DE_BANKLEITZAHL", "US_ABA_ROUTING_TRANSIT_NUMBER", "CA_ROUTING_NUMBER", "AU_BSB_CODE", "FR_RIB").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), date_of_birth: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), start_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), termination_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PatchHrisEmployeesEmployeeIdRequestBody: { "first_name?": /* @__PURE__ */ type("string"), "last_name?": /* @__PURE__ */ type("string"), work_email: /* @__PURE__ */ type("string.email"), "gender?": /* @__PURE__ */ type.enumerated("MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED"), "job_title?": /* @__PURE__ */ type("string"), "home_address?": { "street_1?": /* @__PURE__ */ type("string"), "street_2?": /* @__PURE__ */ type("string"), "city?": /* @__PURE__ */ type("string"), "state?": /* @__PURE__ */ type("string"), "zip_code?": /* @__PURE__ */ type("string"), "country?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[A-Z]{2}$").test(s)), "+": "reject" }, "date_of_birth?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "mobile_phone_number?": /* @__PURE__ */ type("string"), "home_phone_number?": /* @__PURE__ */ type("string"), "nationality?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[A-Z]{2}$").test(s)), "start_date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "legal_entity_id?": /* @__PURE__ */ type("string"), "location_id?": /* @__PURE__ */ type("string"), "remote_fields?": { "humaans?": { "employee?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "hibob?": { "employee?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "sympa?": { "GenericNewHire?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "silae?": { "siret?": /* @__PURE__ */ type("string"), "employee?": { "[string]": /* @__PURE__ */ type("unknown") }, "employment?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "peoplehr?": { "job_role_effective_date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "department?": /* @__PURE__ */ type("string"), "+": "reject" }, "zohopeople?": { "employee_id?": /* @__PURE__ */ type("string >= 1"), "+": "reject" }, "workday?": { "job_requisition_id?": /* @__PURE__ */ type("string"), "position_id?": /* @__PURE__ */ type("string"), "ssn?": /* @__PURE__ */ type("string"), "bank_account?": { iban: /* @__PURE__ */ type("string"), bic: /* @__PURE__ */ type("string"), bank_name: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "deel?": { candidate_id: /* @__PURE__ */ type("string"), candidate_link: /* @__PURE__ */ type("string"), "+": "reject" }, "bamboohr?": { "employee?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "oracle?": { group_id: /* @__PURE__ */ type("string"), department_id: /* @__PURE__ */ type("string"), "+": "reject" }, "adpworkforcenow?": { onboarding_template_code: /* @__PURE__ */ type("string"), applicant_payroll_profile_group_code: /* @__PURE__ */ type("string"), "manager_position_id?": /* @__PURE__ */ type("string"), "home_organization_unit_code?": /* @__PURE__ */ type("string"), "personal_email?": /* @__PURE__ */ type("string"), "+": "reject" }, "azuread?": { password: /* @__PURE__ */ type("string"), "+": "reject" }, "paycor?": { paygroupRemoteId: /* @__PURE__ */ type("string"), departmentRemoteId: /* @__PURE__ */ type("string"), "+": "reject" }, "planday?": { department_remote_id: /* @__PURE__ */ type("string"), "+": "reject" }, "dayforce?": { social_security_number: /* @__PURE__ */ type("string"), pay_type: /* @__PURE__ */ type("string"), pay_class: /* @__PURE__ */ type("string"), pay_group: /* @__PURE__ */ type("string"), base_rate: /* @__PURE__ */ type("number"), role: /* @__PURE__ */ type("string"), location: /* @__PURE__ */ type("string"), department: /* @__PURE__ */ type("string"), job: /* @__PURE__ */ type("string"), country: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "ssn?": /* @__PURE__ */ type("string"), "marital_status?": /* @__PURE__ */ type.enumerated("SINGLE", "MARRIED", "DOMESTIC_PARTNERSHIP", "WIDOWED", "DIVORCED", "SEPARATED", "NOT_MARRIED"), "termination_date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "tax_id?": /* @__PURE__ */ type("string"), "+": "reject" },
  PostHrisEmployeesEmployeeIdDocumentsParameterEmployeeId: /* @__PURE__ */ type("string"),
  PostHrisEmployeesEmployeeIdDocumentsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostHrisEmployeesEmployeeIdDocumentsRequestBody: { category_id: /* @__PURE__ */ type("string"), document: { name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" },
  GetHrisEmployeeDocumentCategoriesParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisEmployeeDocumentCategoriesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisEmployeeDocumentCategoriesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisEmployeeDocumentCategoriesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisEmployeeDocumentCategoriesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisEmployeeDocumentCategoriesParameterIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeeDocumentCategoriesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeeDocumentCategoriesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisTeamsParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisTeamsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisTeamsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisTeamsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisTeamsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisTeamsParameterIds: /* @__PURE__ */ type("string"),
  GetHrisTeamsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisTeamsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type.enumerated("DEPARTMENT", "TEAM", "COST_CENTER").or(/* @__PURE__ */ type("null")), parent_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisGroupsParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisGroupsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisGroupsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisGroupsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisGroupsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisGroupsParameterIds: /* @__PURE__ */ type("string"),
  GetHrisGroupsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisGroupsParameterTypes: /* @__PURE__ */ type("string"),
  GetHrisGroupsParameterNameContains: /* @__PURE__ */ type("string"),
  GetHrisGroupsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type.enumerated("DEPARTMENT", "TEAM", "COST_CENTER").or(/* @__PURE__ */ type("null")), parent_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisEmploymentsParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisEmploymentsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisEmploymentsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisEmploymentsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisEmploymentsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisEmploymentsParameterIds: /* @__PURE__ */ type("string"),
  GetHrisEmploymentsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisEmploymentsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), employee_id: /* @__PURE__ */ type("string"), job_title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), pay_rate: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "pay_period?": [/* @__PURE__ */ type.enumerated("HOUR", "DAY", "WEEK", "TWO_WEEKS", "HALF_MONTH", "MONTH", "TWO_MONTHS", "QUARTER", "HALF_YEAR", "YEAR"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "pay_frequency?": [/* @__PURE__ */ type.enumerated("DAILY", "WEEKLY", "BIWEEKLY", "MONTHLY", "SEMIMONTHLY", "QUARTERLY", "SEMIANNUALLY", "ANNUALLY", "PRO_RATA"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "employment_type?": [/* @__PURE__ */ type.enumerated("FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], pay_currency: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), effective_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisLocationsParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisLocationsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisLocationsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisLocationsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisLocationsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisLocationsParameterIds: /* @__PURE__ */ type("string"),
  GetHrisLocationsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisLocationsParameterNameContains: /* @__PURE__ */ type("string"),
  GetHrisLocationsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "address?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisAbsenceTypesParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisAbsenceTypesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisAbsenceTypesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisAbsenceTypesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisAbsenceTypesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisAbsenceTypesParameterIds: /* @__PURE__ */ type("string"),
  GetHrisAbsenceTypesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisAbsenceTypesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), unit: /* @__PURE__ */ type.enumerated("HOURS", "DAYS").or(/* @__PURE__ */ type("null")), half_days_supported: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), exact_times_supported: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisTimeOffBalancesParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisTimeOffBalancesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisTimeOffBalancesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisTimeOffBalancesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisTimeOffBalancesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisTimeOffBalancesParameterIds: /* @__PURE__ */ type("string"),
  GetHrisTimeOffBalancesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisTimeOffBalancesParameterEmployeeId: /* @__PURE__ */ type("string"),
  GetHrisTimeOffBalancesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), employee_id: /* @__PURE__ */ type("string"), type_id: /* @__PURE__ */ type("string"), balance: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), balance_unit: /* @__PURE__ */ type.enumerated("HOURS", "DAYS").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), used: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), used_unit: /* @__PURE__ */ type.enumerated("HOURS", "DAYS").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), type: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), unit: /* @__PURE__ */ type.enumerated("HOURS", "DAYS").or(/* @__PURE__ */ type("null")), half_days_supported: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), exact_times_supported: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisAbsencesParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisAbsencesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisAbsencesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisAbsencesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisAbsencesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisAbsencesParameterIds: /* @__PURE__ */ type("string"),
  GetHrisAbsencesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisAbsencesParameterDateFrom: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisAbsencesParameterDateUntil: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisAbsencesParameterTypeIds: /* @__PURE__ */ type("string"),
  GetHrisAbsencesParameterEmployeeId: /* @__PURE__ */ type("string"),
  GetHrisAbsencesParameterTimeFrom: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisAbsencesParameterTimeUntil: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisAbsencesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), employee_id: /* @__PURE__ */ type("string"), approver_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), start_date: /* @__PURE__ */ type("null"), end_date: /* @__PURE__ */ type("null"), start_half_day: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), end_half_day: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), start_time: /* @__PURE__ */ type("null"), end_time: /* @__PURE__ */ type("null"), amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), unit: /* @__PURE__ */ type.enumerated("HOURS", "DAYS").or(/* @__PURE__ */ type("null")), "status?": [/* @__PURE__ */ type.enumerated("REQUESTED", "APPROVED", "DECLINED", "CANCELLED", "DELETED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], employee_note: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), type_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), unit: /* @__PURE__ */ type.enumerated("HOURS", "DAYS").or(/* @__PURE__ */ type("null")), half_days_supported: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), exact_times_supported: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostHrisAbsencesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), employee_id: /* @__PURE__ */ type("string"), approver_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), start_date: /* @__PURE__ */ type("null"), end_date: /* @__PURE__ */ type("null"), start_half_day: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), end_half_day: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), start_time: /* @__PURE__ */ type("null"), end_time: /* @__PURE__ */ type("null"), amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), unit: /* @__PURE__ */ type.enumerated("HOURS", "DAYS").or(/* @__PURE__ */ type("null")), "status?": [/* @__PURE__ */ type.enumerated("REQUESTED", "APPROVED", "DECLINED", "CANCELLED", "DELETED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], employee_note: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), type_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostHrisAbsencesRequestBody: { employee_id: /* @__PURE__ */ type("string"), absence_type_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type.enumerated("REQUESTED", "APPROVED"), start_date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), end_date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), start_half_day: "boolean = false", end_half_day: "boolean = false", "amount?": /* @__PURE__ */ type("number >= 0"), "unit?": /* @__PURE__ */ type.enumerated("HOURS", "DAYS"), employee_note: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "start_time?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?:2[0-3]|[01]?\\d):[0-5]?\\d(:[0-5]?\\d)?$").test(s)), "end_time?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?:2[0-3]|[01]?\\d):[0-5]?\\d(:[0-5]?\\d)?$").test(s)), "remote_fields?": { "a3innuvanomina?": { "benefit_type_id?": /* @__PURE__ */ type.enumerated("Delegated Payment", "No Right to Benefit", "Direct payment"), "+": "reject" }, "adpworkforcenow?": { "employment_id?": /* @__PURE__ */ type("string"), "paid_leave?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "+": "reject" }, "+": "reject" },
  DeleteHrisAbsencesAbsenceIdParameterAbsenceId: /* @__PURE__ */ type("string"),
  DeleteHrisAbsencesAbsenceIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), employee_id: /* @__PURE__ */ type("string"), approver_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), start_date: /* @__PURE__ */ type("null"), end_date: /* @__PURE__ */ type("null"), start_half_day: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), end_half_day: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), start_time: /* @__PURE__ */ type("null"), end_time: /* @__PURE__ */ type("null"), amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), unit: /* @__PURE__ */ type.enumerated("HOURS", "DAYS").or(/* @__PURE__ */ type("null")), "status?": [/* @__PURE__ */ type.enumerated("REQUESTED", "APPROVED", "DECLINED", "CANCELLED", "DELETED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], employee_note: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), type_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  DeleteHrisAbsencesAbsenceIdRequestBody: { "remote_fields?": { "adpworkforcenow?": { "employment_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" },
  GetHrisLegalEntitiesParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisLegalEntitiesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisLegalEntitiesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisLegalEntitiesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisLegalEntitiesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisLegalEntitiesParameterIds: /* @__PURE__ */ type("string"),
  GetHrisLegalEntitiesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisLegalEntitiesParameterNameContains: /* @__PURE__ */ type("string"),
  GetHrisLegalEntitiesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "address?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisTimesheetsParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisTimesheetsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisTimesheetsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisTimesheetsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisTimesheetsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisTimesheetsParameterIds: /* @__PURE__ */ type("string"),
  GetHrisTimesheetsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisTimesheetsParameterEmployeeId: /* @__PURE__ */ type("string"),
  GetHrisTimesheetsParameterStartedBefore: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisTimesheetsParameterStartedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisTimesheetsParameterEndedBefore: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisTimesheetsParameterEndedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisTimesheetsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), employee_id: /* @__PURE__ */ type("string"), started_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), ended_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), timezone: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[+-](?:0\\d|1[0-4]):[0-5]\\d$").test(s)).or(/* @__PURE__ */ type("null")), payable_hours: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), unpaid_break_minutes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "breaks?": /* @__PURE__ */ type({ ended_at: [/* @__PURE__ */ type("string.date"), "|", /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s))], paid: /* @__PURE__ */ type("boolean"), started_at: [/* @__PURE__ */ type("string.date"), "|", /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s))], "+": "reject" }).array().or(/* @__PURE__ */ type("null")), approval_status: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), approved_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), comment: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisPerformanceReviewCyclesParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisPerformanceReviewCyclesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisPerformanceReviewCyclesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisPerformanceReviewCyclesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisPerformanceReviewCyclesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisPerformanceReviewCyclesParameterIds: /* @__PURE__ */ type("string"),
  GetHrisPerformanceReviewCyclesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisPerformanceReviewCyclesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), review_period_start_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisPerformanceReviewsParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisPerformanceReviewsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisPerformanceReviewsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisPerformanceReviewsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisPerformanceReviewsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisPerformanceReviewsParameterIds: /* @__PURE__ */ type("string"),
  GetHrisPerformanceReviewsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisPerformanceReviewsParameterTypes: /* @__PURE__ */ type("string"),
  GetHrisPerformanceReviewsParameterReviewCycleIds: /* @__PURE__ */ type("string"),
  GetHrisPerformanceReviewsParameterRevieweeIds: /* @__PURE__ */ type("string"),
  GetHrisPerformanceReviewsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("MANAGER", "DIRECT_REPORT", "PEER", "SELF").or(/* @__PURE__ */ type("null")), summary_comment: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "summary_rating?": [{ type: /* @__PURE__ */ type("'NUMERIC'"), min: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), value: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", [{ type: /* @__PURE__ */ type("'SINGLE_SELECT'"), ordered_options: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), value: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", /* @__PURE__ */ type("null")]], changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), reviewee: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), display_full_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "work_email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }, reviewer: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), display_full_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "work_email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), review_cycle: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), review_period_start_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetHrisSkillsParameterIds: /* @__PURE__ */ type("string"),
  GetHrisSkillsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisSkillsParameterNameContains: /* @__PURE__ */ type("string"),
  GetHrisSkillsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string"), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), ordered_levels: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostHrisSkillsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string"), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), ordered_levels: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PostHrisSkillsRequestBody: { name: /* @__PURE__ */ type("string"), "levels?": /* @__PURE__ */ type("string").array(), "+": "reject" },
  PatchHrisSkillsSkillIdParameterSkillId: /* @__PURE__ */ type("string"),
  PatchHrisSkillsSkillIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string"), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), ordered_levels: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PatchHrisSkillsSkillIdRequestBody: { "name?": /* @__PURE__ */ type("string"), "levels?": /* @__PURE__ */ type("string").array(), "+": "reject" },
  DeleteHrisSkillsSkillIdParameterSkillId: /* @__PURE__ */ type("string"),
  DeleteHrisSkillsSkillIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string"), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), ordered_levels: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  DeleteHrisSkillsSkillIdRequestBody: { "+": "reject" },
  GetHrisEmployeeSkillAssignmentsParameterIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeeSkillAssignmentsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeeSkillAssignmentsParameterEmployeeIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeeSkillAssignmentsParameterSkillIds: /* @__PURE__ */ type("string"),
  GetHrisEmployeeSkillAssignmentsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), employee_id: /* @__PURE__ */ type("string"), skill_id: /* @__PURE__ */ type("string"), current_level: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostHrisEmployeeSkillAssignmentsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), employee_id: /* @__PURE__ */ type("string"), skill_id: /* @__PURE__ */ type("string"), current_level: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PostHrisEmployeeSkillAssignmentsRequestBody: { employee_id: /* @__PURE__ */ type("string"), skill_id: /* @__PURE__ */ type("string"), "current_level?": /* @__PURE__ */ type("string"), "+": "reject" },
  PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId: /* @__PURE__ */ type("string"),
  PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), employee_id: /* @__PURE__ */ type("string"), skill_id: /* @__PURE__ */ type("string"), current_level: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody: { current_level: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" },
  DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId: /* @__PURE__ */ type("string"),
  DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), employee_id: /* @__PURE__ */ type("string"), skill_id: /* @__PURE__ */ type("string"), current_level: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody: { "+": "reject" },
  GetHrisStaffingEntitiesParameterCursor: /* @__PURE__ */ type("string"),
  GetHrisStaffingEntitiesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetHrisStaffingEntitiesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetHrisStaffingEntitiesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisStaffingEntitiesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetHrisStaffingEntitiesParameterIds: /* @__PURE__ */ type("string"),
  GetHrisStaffingEntitiesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetHrisStaffingEntitiesParameterModelTypes: /* @__PURE__ */ type("string"),
  GetHrisStaffingEntitiesParameterStatuses: /* @__PURE__ */ type("string"),
  GetHrisStaffingEntitiesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), model_type: /* @__PURE__ */ type.enumerated("JOB", "POSITION", "REQUISITION").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), status: /* @__PURE__ */ type.enumerated("OPEN_LIMITED", "OPEN_UNLIMITED", "PENDING", "FROZEN", "FILLED", "CLOSED").or(/* @__PURE__ */ type("null")), "employment_types?": /* @__PURE__ */ type({ remote_label: /* @__PURE__ */ type("string"), unified_type: /* @__PURE__ */ type.enumerated("FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "WORKING_STUDENT", "APPRENTICESHIP", "TRAINING").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), number_of_openings: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), parent_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), locations: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), legal_entities: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), groups: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type.enumerated("DEPARTMENT", "TEAM", "COST_CENTER").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetAtsApplicationsParameterCursor: /* @__PURE__ */ type("string"),
  GetAtsApplicationsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAtsApplicationsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsApplicationsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsApplicationsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsApplicationsParameterIds: /* @__PURE__ */ type("string"),
  GetAtsApplicationsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsApplicationsParameterOutcome: /* @__PURE__ */ type.enumerated("PENDING", "HIRED", "DECLINED"),
  GetAtsApplicationsParameterOutcomes: /* @__PURE__ */ type("string"),
  GetAtsApplicationsParameterJobIds: /* @__PURE__ */ type("string"),
  GetAtsApplicationsParameterJobRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsApplicationsParameterCurrentStageIds: /* @__PURE__ */ type("string"),
  GetAtsApplicationsParameterRemoteCreatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsApplicationsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), outcome: /* @__PURE__ */ type.enumerated("PENDING", "HIRED", "DECLINED").or(/* @__PURE__ */ type("null")), rejection_reason_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), rejected_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), current_stage_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), candidate_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), screening_question_answers: /* @__PURE__ */ type([{ answer: { content: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'TEXT'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { choice: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'SINGLE_SELECT'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { choices: /* @__PURE__ */ type("string").array(), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'MULTI_SELECT'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { checked: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'BOOLEAN'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { number: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'NUMBER'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s)).or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'DATE'"), "+": "reject" }, "+": "reject" }, "|", { answer: { "raw?": /* @__PURE__ */ type("null"), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'UNKNOWN'"), "+": "reject" }, "+": "reject" }]]]]]]).array().or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), candidate: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email_addresses: /* @__PURE__ */ type({ "email_address?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), phone_numbers: /* @__PURE__ */ type({ phone_number: /* @__PURE__ */ type("string"), "type?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), social_media: /* @__PURE__ */ type({ "link?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "type?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "username?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), source: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), tags: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).or(/* @__PURE__ */ type("null")), current_stage: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), index: /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), job: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), interviews: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), starting_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), ending_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "location?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), canceled: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), offers: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), status: /* @__PURE__ */ type.enumerated("ACCEPTED", "DECLINED", "SENT", "APPROVED", "DRAFT", "ABANDONED").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PutAtsApplicationsApplicationIdStageParameterApplicationId: /* @__PURE__ */ type("string"),
  PutAtsApplicationsApplicationIdStagePositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PutAtsApplicationsApplicationIdStageRequestBody: { stage_id: /* @__PURE__ */ type("string"), "remote_fields?": /* @__PURE__ */ type({ "workday?": { "Workflow_Step_ID?": /* @__PURE__ */ type("string"), "Step_Type?": /* @__PURE__ */ type.enumerated("Next_Step_Reference", "Disposition_Step_Reference"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore")).onUndeclaredKey("reject"), "+": "reject" },
  PostAtsApplicationsApplicationIdResultLinksParameterApplicationId: /* @__PURE__ */ type("string"),
  PostAtsApplicationsApplicationIdResultLinksPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsApplicationsApplicationIdResultLinksRequestBody: { label: /* @__PURE__ */ type("string"), url: /* @__PURE__ */ type("string.url"), "details?": { custom_field_name_prefix: /* @__PURE__ */ type("string"), attributes: /* @__PURE__ */ type({ key: /* @__PURE__ */ type("string"), value: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" }, "remote_fields?": /* @__PURE__ */ type({ "icims?": { "assessment_package_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "oracle?": { "override_document_category?": /* @__PURE__ */ type.enumerated("IRC_CANDIDATE_RESUME", "IRC_CANDIDATE_COVERLETTER", "MISC", "IRC_INTERNAL"), "multi_post_to_all_current_applications?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore")).onUndeclaredKey("reject"), "+": "reject" },
  PostAtsApplicationsApplicationIdNotesParameterApplicationId: /* @__PURE__ */ type("string"),
  PostAtsApplicationsApplicationIdNotesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsApplicationsApplicationIdNotesRequestBody: { content: /* @__PURE__ */ type("string"), content_type: /* @__PURE__ */ type("'PLAIN_TEXT'"), "remote_fields?": /* @__PURE__ */ type({ "teamtailor?": { "user_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "greenhouse?": { "visibility?": /* @__PURE__ */ type.enumerated("admin_only", "private", "public"), "+": "reject" }, "recruitee?": { "visibility?": /* @__PURE__ */ type("unknown"), "is_json?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "bullhorn?": { "action?": /* @__PURE__ */ type("string"), "+": "reject" }, "lever?": { "perform_as?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore")).onUndeclaredKey("reject"), "+": "reject" },
  GetAtsApplicationsApplicationIdAttachmentsParameterApplicationId: /* @__PURE__ */ type("string"),
  GetAtsApplicationsApplicationIdAttachmentsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { results: /* @__PURE__ */ type({ type: /* @__PURE__ */ type.enumerated("CV", "COVER_LETTER", "OTHER"), id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), data_url: /* @__PURE__ */ type("string"), file_name: /* @__PURE__ */ type("string"), content_type: /* @__PURE__ */ type("string"), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsApplicationsApplicationIdAttachmentsParameterApplicationId: /* @__PURE__ */ type("string"),
  PostAtsApplicationsApplicationIdAttachmentsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsApplicationsApplicationIdAttachmentsRequestBody: { attachment: { name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("CV", "COVER_LETTER", "OTHER"), "+": "reject" }, "remote_fields?": /* @__PURE__ */ type({ "oracle?": { "override_document_category?": /* @__PURE__ */ type.enumerated("IRC_CANDIDATE_RESUME", "IRC_CANDIDATE_COVERLETTER", "MISC", "IRC_INTERNAL"), "multi_post_to_all_current_applications?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore")).onUndeclaredKey("reject"), "+": "reject" },
  PostAtsApplicationsApplicationIdRejectParameterApplicationId: /* @__PURE__ */ type("string"),
  PostAtsApplicationsApplicationIdRejectPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsApplicationsApplicationIdRejectRequestBody: { rejection_reason_id: /* @__PURE__ */ type("string"), "note?": /* @__PURE__ */ type("string"), "remote_fields?": /* @__PURE__ */ type({ "greenhouse?": { "rejection_email?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "teamtailor?": { "user_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore")).onUndeclaredKey("reject"), "+": "reject" },
  PostAtsApplicationsApplicationIdInterviewsParameterApplicationId: /* @__PURE__ */ type("string"),
  PostAtsApplicationsApplicationIdInterviewsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" },
  PostAtsApplicationsApplicationIdInterviewsRequestBody: { title: /* @__PURE__ */ type("string"), start_time: /* @__PURE__ */ type("string"), end_time: /* @__PURE__ */ type("string"), interviewer_user_ids: /* @__PURE__ */ type("string").array(), organizer_user_id: /* @__PURE__ */ type("string"), location: { type: /* @__PURE__ */ type.enumerated("PHYSICAL", "VIRTUAL"), "address?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" },
  PatchAtsApplicationsApplicationIdInterviewsParameterApplicationId: /* @__PURE__ */ type("string"),
  PatchAtsApplicationsApplicationIdInterviewsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" },
  PatchAtsApplicationsApplicationIdInterviewsRequestBody: { interview_id: /* @__PURE__ */ type("string"), title: /* @__PURE__ */ type("string"), start_time: /* @__PURE__ */ type("string"), end_time: /* @__PURE__ */ type("string"), interviewer_user_ids: /* @__PURE__ */ type("string").array(), organizer_user_id: /* @__PURE__ */ type("string"), location: { type: /* @__PURE__ */ type.enumerated("PHYSICAL", "VIRTUAL"), "address?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" },
  GetAtsCandidatesParameterCursor: /* @__PURE__ */ type("string"),
  GetAtsCandidatesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAtsCandidatesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsCandidatesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsCandidatesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsCandidatesParameterIds: /* @__PURE__ */ type("string"),
  GetAtsCandidatesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsCandidatesParameterEmail: /* @__PURE__ */ type("string.email"),
  GetAtsCandidatesParameterJobIds: /* @__PURE__ */ type("string"),
  GetAtsCandidatesParameterFirstName: /* @__PURE__ */ type("string"),
  GetAtsCandidatesParameterLastName: /* @__PURE__ */ type("string"),
  GetAtsCandidatesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), company: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), confidential: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), source: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), phone_numbers: /* @__PURE__ */ type({ phone_number: /* @__PURE__ */ type("string"), "type?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), email_addresses: /* @__PURE__ */ type({ "email_address?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), social_media: /* @__PURE__ */ type({ "link?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "type?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "username?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), "location?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), applications: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), outcome: /* @__PURE__ */ type.enumerated("PENDING", "HIRED", "DECLINED").or(/* @__PURE__ */ type("null")), rejection_reason_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), rejected_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), current_stage: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), index: /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), job: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string"), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), tags: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostAtsCandidatesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), company: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), confidential: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), source: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), phone_numbers: /* @__PURE__ */ type({ phone_number: /* @__PURE__ */ type("string"), "type?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), email_addresses: /* @__PURE__ */ type({ "email_address?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), social_media: /* @__PURE__ */ type({ "link?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "type?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "username?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), "location?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), applications: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), outcome: /* @__PURE__ */ type.enumerated("PENDING", "HIRED", "DECLINED").or(/* @__PURE__ */ type("null")), rejection_reason_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), rejected_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), current_stage: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), index: /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), job: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string"), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), tags: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsCandidatesRequestBody: { candidate: { first_name: /* @__PURE__ */ type("string"), last_name: /* @__PURE__ */ type("string"), email_address: /* @__PURE__ */ type("string.email"), "additional_email_addresses?": /* @__PURE__ */ type({ type: /* @__PURE__ */ type.enumerated("PERSONAL", "WORK", "OTHER"), email_address: /* @__PURE__ */ type("string.email"), "+": "reject" }).array(), "company?": /* @__PURE__ */ type("string"), "title?": /* @__PURE__ */ type("string"), "phone_number?": /* @__PURE__ */ type("string"), "additional_phone_numbers?": /* @__PURE__ */ type({ type: /* @__PURE__ */ type.enumerated("PERSONAL", "WORK", "OTHER"), phone_number: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "location?": { "city?": /* @__PURE__ */ type("string"), country: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[A-Z]{2}$").test(s)), "state?": /* @__PURE__ */ type("string"), "street_1?": /* @__PURE__ */ type("string"), "zip_code?": /* @__PURE__ */ type("string"), "+": "reject" }, "gender?": /* @__PURE__ */ type.enumerated("MALE", "FEMALE", "OTHER"), "availability_date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "salary_expectations?": { period: /* @__PURE__ */ type.enumerated("MONTH", "YEAR"), amount: /* @__PURE__ */ type("number"), "+": "reject" }, social_links: /* @__PURE__ */ type({ url: /* @__PURE__ */ type("string.url"), "+": "reject" }).array(), "+": "reject" }, application: { job_id: /* @__PURE__ */ type("string"), "stage_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "screening_question_answers?": /* @__PURE__ */ type({ question_id: /* @__PURE__ */ type("string"), answer: [/* @__PURE__ */ type("string"), "|", [/* @__PURE__ */ type("boolean"), "|", [/* @__PURE__ */ type("number"), "|", [/* @__PURE__ */ type("string").array(), "|", [/* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "|", { name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), "+": "reject" }]]]]], "+": "reject" }).array(), attachments: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("CV", "COVER_LETTER", "OTHER"), "+": "reject" }).array(), "source?": { "name?": /* @__PURE__ */ type("string"), "unified_key?": /* @__PURE__ */ type("string"), "id?": /* @__PURE__ */ type("string"), "+": "reject" }, "sourced_by?": { user_id: /* @__PURE__ */ type("string"), "+": "reject" }, "gdpr_consent?": { "expires_at?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "given?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "remote_fields?": /* @__PURE__ */ type({ "successfactors?": { "Candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "JobApplication?": { "[string]": /* @__PURE__ */ type("unknown") }, "copyJobApplicationAttachments?": /* @__PURE__ */ type("boolean"), "update_existing_candidate?": /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), "+": "reject" }, "personio?": { "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "talentsoft?": { "applicant?": { "[string]": /* @__PURE__ */ type("unknown") }, "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "teamtailor?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "application?": { "attributes?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "+": "reject" }, "greenhouse?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "lever?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "workable?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "workday?": { "Candidate_Data?": { "Name_Detail_Data?": { "Middle_Name?": /* @__PURE__ */ type("string"), "Social_Suffix_Reference?": { Predefined_Name_Component_ID: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "Language_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Job_Application_Data?": { "Job_Applied_To_Data?": { "Global_Personal_Information_Data?": { "Date_of_Birth?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "Resume_Data?": { "Education_Data?": /* @__PURE__ */ type({ "School_Name?": /* @__PURE__ */ type("string"), "First_Year_Attended?": /* @__PURE__ */ type("number"), "Last_Year_Attended?": /* @__PURE__ */ type("number"), "Field_of_Study_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Degree_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Grade_Average?": /* @__PURE__ */ type("string"), "+": "reject" }).array(), "Skill_Data?": /* @__PURE__ */ type({ "Skill_Name?": /* @__PURE__ */ type("string"), "+": "reject" }).array(), "Language_Data?": /* @__PURE__ */ type({ "Language_Reference?": { "WID?": /* @__PURE__ */ type("string"), "+": "reject" }, "Language?": { "Native?": /* @__PURE__ */ type("boolean"), Language_Ability: /* @__PURE__ */ type({ "Language_Ability_Data?": { "Language_Proficiency_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Language_Ability_Type_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" }).array(), "+": "reject" }, "+": "reject" }).array(), "Experience_Data?": /* @__PURE__ */ type({ Company_Name: /* @__PURE__ */ type("string"), Title: /* @__PURE__ */ type("string"), "Location?": /* @__PURE__ */ type("string"), Start_Date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "End_Date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "Currently_Work_Here?": /* @__PURE__ */ type("boolean"), "Description?": /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" }, "+": "reject" }, "Contact_Data?": { "Location_Data?": { "Address_Line_1?": /* @__PURE__ */ type("string"), "Address_Line_2?": /* @__PURE__ */ type("string"), "Region_Subdivision_1?": /* @__PURE__ */ type("string"), "Country_Region_Reference?": { Country_Region_ID: /* @__PURE__ */ type("string"), "+": "reject" }, "Country_City_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" }, "Worker_Reference?": { "WID?": /* @__PURE__ */ type("string"), "Employee_ID?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "Override_Source_Reference_WID?": /* @__PURE__ */ type("string"), "+": "reject" }, "zohorecruit?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "bullhorn?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "job_submission?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "smartrecruiters?": { "candidate_with_questions?": { "[string]": /* @__PURE__ */ type("unknown") }, "candidate_without_questions?": { "[string]": /* @__PURE__ */ type("unknown") }, "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "consent_decisions?": { "SINGLE?": /* @__PURE__ */ type("boolean"), "SMART_RECRUIT?": /* @__PURE__ */ type("boolean"), "SMART_CRM?": /* @__PURE__ */ type("boolean"), "SMART_MESSAGE_SMS?": /* @__PURE__ */ type("boolean"), "SMART_MESSAGE_WHATSAPP?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "+": "reject" }, "talentadore?": { "applications?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "guidecom?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "dvinci?": { "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "hrworks?": { "jobApplication?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "jobylon?": { "application?": { "message?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "avature?": { "workflow?": { "step?": { id: /* @__PURE__ */ type("number.integer"), "+": "reject" }, "+": "reject" }, "+": "reject" }, "recruitee?": { "candidate?": { "cover_letter_text?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "rexx?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "umantis?": { "person?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "piloga?": { "candidate?": { "street?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "pinpoint?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "covetorest?": { "candidate?": { "mandant?": /* @__PURE__ */ type("number"), "+": "reject" }, "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore")).onUndeclaredKey("reject"), "+": "reject" },
  GetAtsCandidatesCandidateIdAttachmentsParameterCandidateId: /* @__PURE__ */ type("string"),
  GetAtsCandidatesCandidateIdAttachmentsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[1-9A-HJ-NP-Za-km-z]+$").test(s)), application_id: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[1-9A-HJ-NP-Za-km-z]+$").test(s)).or(/* @__PURE__ */ type("null")), candidate_id: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[1-9A-HJ-NP-Za-km-z]+$").test(s)), type: /* @__PURE__ */ type.enumerated("CV", "COVER_LETTER", "OTHER"), remote_id: /* @__PURE__ */ type("string"), data_url: /* @__PURE__ */ type("string"), file_name: /* @__PURE__ */ type("string"), content_type: /* @__PURE__ */ type("string"), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsCandidatesCandidateIdAttachmentsParameterCandidateId: /* @__PURE__ */ type("string"),
  PostAtsCandidatesCandidateIdAttachmentsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsCandidatesCandidateIdAttachmentsRequestBody: { attachment: { name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("CV", "COVER_LETTER", "OTHER"), "+": "reject" }, "remote_fields?": { "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" },
  PostAtsCandidatesCandidateIdResultLinksParameterCandidateId: /* @__PURE__ */ type("string"),
  PostAtsCandidatesCandidateIdResultLinksPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsCandidatesCandidateIdResultLinksRequestBody: { label: /* @__PURE__ */ type("string"), url: /* @__PURE__ */ type("string.url"), "details?": { custom_field_name_prefix: /* @__PURE__ */ type("string"), attributes: /* @__PURE__ */ type({ key: /* @__PURE__ */ type("string"), value: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" }, "remote_fields?": /* @__PURE__ */ type({ "icims?": { "assessment_package_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "oracle?": { "override_document_category?": /* @__PURE__ */ type.enumerated("IRC_CANDIDATE_RESUME", "IRC_CANDIDATE_COVERLETTER", "MISC", "IRC_INTERNAL"), "multi_post_to_all_current_applications?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore")).onUndeclaredKey("reject"), "+": "reject" },
  PostAtsCandidatesCandidateIdTagsParameterCandidateId: /* @__PURE__ */ type("string"),
  PostAtsCandidatesCandidateIdTagsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsCandidatesCandidateIdTagsRequestBody: { tag: { name: /* @__PURE__ */ type("string >= 1"), "+": "reject" }, "remote_fields?": { "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" },
  DeleteAtsCandidatesCandidateIdTagsParameterCandidateId: /* @__PURE__ */ type("string"),
  DeleteAtsCandidatesCandidateIdTagsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  DeleteAtsCandidatesCandidateIdTagsRequestBody: { tag: { name: /* @__PURE__ */ type("string"), "+": "reject" }, "remote_fields?": { "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" },
  GetAtsTagsParameterCursor: /* @__PURE__ */ type("string"),
  GetAtsTagsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAtsTagsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsTagsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsTagsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsTagsParameterIds: /* @__PURE__ */ type("string"),
  GetAtsTagsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsTagsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetAtsApplicationStagesParameterCursor: /* @__PURE__ */ type("string"),
  GetAtsApplicationStagesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAtsApplicationStagesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsApplicationStagesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsApplicationStagesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsApplicationStagesParameterIds: /* @__PURE__ */ type("string"),
  GetAtsApplicationStagesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsApplicationStagesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetAtsJobsParameterCursor: /* @__PURE__ */ type("string"),
  GetAtsJobsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAtsJobsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsJobsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsJobsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsJobsParameterIds: /* @__PURE__ */ type("string"),
  GetAtsJobsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsJobsParameterJobCodes: /* @__PURE__ */ type("string"),
  GetAtsJobsParameterPostUrl: /* @__PURE__ */ type("string"),
  GetAtsJobsParameterStatus: /* @__PURE__ */ type.enumerated("OPEN", "CLOSED", "DRAFT", "ARCHIVED"),
  GetAtsJobsParameterStatuses: /* @__PURE__ */ type("string"),
  GetAtsJobsParameterEmploymentTypes: /* @__PURE__ */ type("string"),
  GetAtsJobsParameterVisibilities: /* @__PURE__ */ type("string"),
  GetAtsJobsParameterRemoteCreatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsJobsParameterNameContains: /* @__PURE__ */ type("string"),
  GetAtsJobsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_code: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), confidential: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), weekly_hours: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "employment_type?": [/* @__PURE__ */ type.enumerated("FULL_TIME", "PART_TIME", "CONTRACT", "SEASONAL", "INTERNSHIP"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "status?": [/* @__PURE__ */ type.enumerated("OPEN", "CLOSED", "DRAFT", "ARCHIVED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "visibility?": [/* @__PURE__ */ type.enumerated("PUBLIC", "INTERNAL", "UNLISTED", "CONFIDENTIAL"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], category: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), department: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), post_url: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), experience_level: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "remote_work_status?": [/* @__PURE__ */ type.enumerated("REMOTE", "HYBRID", "TEMPORARY", "ON_SITE"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], salary_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), salary_amount_from: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), salary_amount_to: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), salary_currency: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "salary_period?": [/* @__PURE__ */ type.enumerated("YEAR", "MONTH", "TWO_WEEKS", "WEEK", "DAY", "HOUR"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "location?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), opened_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), closed_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), contact_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), stages: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "index?": /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), screening_questions: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "format?": [{ "display_type?": /* @__PURE__ */ type.enumerated("SINGLE_LINE", "MULTI_LINE", "EMAIL", "URL").or(/* @__PURE__ */ type("null")), "max_length?": /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'TEXT'"), "+": "reject" }, "|", [{ display_type: /* @__PURE__ */ type.enumerated("SLIDER", "FIELD").or(/* @__PURE__ */ type("null")), "max?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "min?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'NUMBER'"), "+": "reject" }, "|", [{ "accepted_mime_types?": /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "max_file_size_bytes?": /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'FILE'"), "+": "reject" }, "|", [{ "display_type?": /* @__PURE__ */ type.enumerated("DROPDOWN", "RADIO").or(/* @__PURE__ */ type("null")), options: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), "remote_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string"), "+": "reject" }).array(), type: /* @__PURE__ */ type("'SINGLE_SELECT'"), "+": "reject" }, "|", [{ type: /* @__PURE__ */ type("'BOOLEAN'"), "+": "reject" }, "|", [{ type: /* @__PURE__ */ type("'DATE'"), "+": "reject" }, "|", [{ options: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), "remote_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string"), "+": "reject" }).array(), type: /* @__PURE__ */ type("'MULTI_SELECT'"), "+": "reject" }, "|", [{ type: /* @__PURE__ */ type("'INFORMATION'"), "+": "reject" }, "|", [{ "raw_question?": /* @__PURE__ */ type("unknown"), type: /* @__PURE__ */ type("'UNKNOWN'"), "+": "reject" }, "|", /* @__PURE__ */ type("null")]]]]]]]]], category: /* @__PURE__ */ type.enumerated("EEO", "DEMOGRAPHIC").or(/* @__PURE__ */ type("null")), "index?": /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), required: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), "precondition_question_id?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[1-9A-HJ-NP-Za-km-z]+$").test(s)).or(/* @__PURE__ */ type("null")), precondition_options: [/* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[1-9A-HJ-NP-Za-km-z]+$").test(s)).array(), "|", [/* @__PURE__ */ type("boolean").array(), "|", /* @__PURE__ */ type("null")]], "+": "reject" }).array(), job_postings: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description_html: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), status: /* @__PURE__ */ type.enumerated("ACTIVE", "INACTIVE", "DRAFT").or(/* @__PURE__ */ type("null")), visibility: /* @__PURE__ */ type.enumerated("PUBLIC", "INTERNAL", "UNLISTED").or(/* @__PURE__ */ type("null")), url: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), hiring_team: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), hiring_team_roles: /* @__PURE__ */ type.enumerated("RECRUITER", "HIRING_MANAGER", "COORDINATOR", "SOURCER", "INTERVIEWER").array(), job_roles: /* @__PURE__ */ type({ remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), scope: /* @__PURE__ */ type.enumerated("SYSTEM", "JOB").or(/* @__PURE__ */ type("null")), unified_type: /* @__PURE__ */ type.enumerated("HIRING_MANAGER", "RECRUITER", "COORDINATOR", "SOURCER", "INTERVIEWER", "ADMIN").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostAtsJobsJobIdApplicationsParameterJobId: /* @__PURE__ */ type("string"),
  PostAtsJobsJobIdApplicationsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), outcome: /* @__PURE__ */ type.enumerated("PENDING", "HIRED", "DECLINED").or(/* @__PURE__ */ type("null")), rejection_reason_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), rejected_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), current_stage_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), candidate_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), screening_question_answers: /* @__PURE__ */ type([{ answer: { content: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'TEXT'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { choice: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'SINGLE_SELECT'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { choices: /* @__PURE__ */ type("string").array(), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'MULTI_SELECT'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { checked: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'BOOLEAN'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { number: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'NUMBER'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s)).or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'DATE'"), "+": "reject" }, "+": "reject" }, "|", { answer: { "raw?": /* @__PURE__ */ type("null"), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'UNKNOWN'"), "+": "reject" }, "+": "reject" }]]]]]]).array().or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), current_stage: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), index: /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), job: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string"), "+": "reject" }).or(/* @__PURE__ */ type("null")), candidate: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), company: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), confidential: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), source: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), phone_numbers: /* @__PURE__ */ type({ phone_number: /* @__PURE__ */ type("string"), "type?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), email_addresses: /* @__PURE__ */ type({ "email_address?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), social_media: /* @__PURE__ */ type({ "link?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "type?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "username?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), "location?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), tags: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsJobsJobIdApplicationsRequestBody: { "stage_id?": /* @__PURE__ */ type("string"), candidate: { first_name: /* @__PURE__ */ type("string"), last_name: /* @__PURE__ */ type("string"), email_address: /* @__PURE__ */ type("string.email"), "additional_email_addresses?": /* @__PURE__ */ type({ type: /* @__PURE__ */ type.enumerated("PERSONAL", "WORK", "OTHER"), email_address: /* @__PURE__ */ type("string.email"), "+": "reject" }).array(), "company?": /* @__PURE__ */ type("string"), "title?": /* @__PURE__ */ type("string"), "phone_number?": /* @__PURE__ */ type("string"), "additional_phone_numbers?": /* @__PURE__ */ type({ type: /* @__PURE__ */ type.enumerated("PERSONAL", "WORK", "OTHER"), phone_number: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "location?": { "city?": /* @__PURE__ */ type("string"), country: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[A-Z]{2}$").test(s)), "state?": /* @__PURE__ */ type("string"), "street_1?": /* @__PURE__ */ type("string"), "zip_code?": /* @__PURE__ */ type("string"), "+": "reject" }, "gender?": /* @__PURE__ */ type.enumerated("MALE", "FEMALE", "OTHER"), "availability_date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "salary_expectations?": { period: /* @__PURE__ */ type.enumerated("MONTH", "YEAR"), amount: /* @__PURE__ */ type("number"), "+": "reject" }, social_links: /* @__PURE__ */ type({ url: /* @__PURE__ */ type("string.url"), "+": "reject" }).array(), "+": "reject" }, attachments: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("CV", "COVER_LETTER", "OTHER"), "+": "reject" }).array(), "source?": { "name?": /* @__PURE__ */ type("string"), "unified_key?": /* @__PURE__ */ type("string"), "id?": /* @__PURE__ */ type("string"), "+": "reject" }, "sourced_by?": { user_id: /* @__PURE__ */ type("string"), "+": "reject" }, "gdpr_consent?": { "expires_at?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "given?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "remote_fields?": /* @__PURE__ */ type({ "successfactors?": { "Candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "JobApplication?": { "[string]": /* @__PURE__ */ type("unknown") }, "copyJobApplicationAttachments?": /* @__PURE__ */ type("boolean"), "update_existing_candidate?": /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), "+": "reject" }, "personio?": { "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "talentsoft?": { "applicant?": { "[string]": /* @__PURE__ */ type("unknown") }, "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "teamtailor?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "application?": { "attributes?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "+": "reject" }, "greenhouse?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "lever?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "workable?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "workday?": { "Candidate_Data?": { "Name_Detail_Data?": { "Middle_Name?": /* @__PURE__ */ type("string"), "Social_Suffix_Reference?": { Predefined_Name_Component_ID: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "Language_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Job_Application_Data?": { "Job_Applied_To_Data?": { "Global_Personal_Information_Data?": { "Date_of_Birth?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "Resume_Data?": { "Education_Data?": /* @__PURE__ */ type({ "School_Name?": /* @__PURE__ */ type("string"), "First_Year_Attended?": /* @__PURE__ */ type("number"), "Last_Year_Attended?": /* @__PURE__ */ type("number"), "Field_of_Study_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Degree_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Grade_Average?": /* @__PURE__ */ type("string"), "+": "reject" }).array(), "Skill_Data?": /* @__PURE__ */ type({ "Skill_Name?": /* @__PURE__ */ type("string"), "+": "reject" }).array(), "Language_Data?": /* @__PURE__ */ type({ "Language_Reference?": { "WID?": /* @__PURE__ */ type("string"), "+": "reject" }, "Language?": { "Native?": /* @__PURE__ */ type("boolean"), Language_Ability: /* @__PURE__ */ type({ "Language_Ability_Data?": { "Language_Proficiency_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Language_Ability_Type_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" }).array(), "+": "reject" }, "+": "reject" }).array(), "Experience_Data?": /* @__PURE__ */ type({ Company_Name: /* @__PURE__ */ type("string"), Title: /* @__PURE__ */ type("string"), "Location?": /* @__PURE__ */ type("string"), Start_Date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "End_Date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "Currently_Work_Here?": /* @__PURE__ */ type("boolean"), "Description?": /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" }, "+": "reject" }, "Contact_Data?": { "Location_Data?": { "Address_Line_1?": /* @__PURE__ */ type("string"), "Address_Line_2?": /* @__PURE__ */ type("string"), "Region_Subdivision_1?": /* @__PURE__ */ type("string"), "Country_Region_Reference?": { Country_Region_ID: /* @__PURE__ */ type("string"), "+": "reject" }, "Country_City_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" }, "Worker_Reference?": { "WID?": /* @__PURE__ */ type("string"), "Employee_ID?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "Override_Source_Reference_WID?": /* @__PURE__ */ type("string"), "+": "reject" }, "zohorecruit?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "bullhorn?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "job_submission?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "smartrecruiters?": { "candidate_with_questions?": { "[string]": /* @__PURE__ */ type("unknown") }, "candidate_without_questions?": { "[string]": /* @__PURE__ */ type("unknown") }, "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "consent_decisions?": { "SINGLE?": /* @__PURE__ */ type("boolean"), "SMART_RECRUIT?": /* @__PURE__ */ type("boolean"), "SMART_CRM?": /* @__PURE__ */ type("boolean"), "SMART_MESSAGE_SMS?": /* @__PURE__ */ type("boolean"), "SMART_MESSAGE_WHATSAPP?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "+": "reject" }, "talentadore?": { "applications?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "guidecom?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "dvinci?": { "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "hrworks?": { "jobApplication?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "jobylon?": { "application?": { "message?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "avature?": { "workflow?": { "step?": { id: /* @__PURE__ */ type("number.integer"), "+": "reject" }, "+": "reject" }, "+": "reject" }, "recruitee?": { "candidate?": { "cover_letter_text?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "rexx?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "umantis?": { "person?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "piloga?": { "candidate?": { "street?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "pinpoint?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "covetorest?": { "candidate?": { "mandant?": /* @__PURE__ */ type("number"), "+": "reject" }, "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore")).onUndeclaredKey("reject"), "screening_question_answers?": /* @__PURE__ */ type({ question_id: /* @__PURE__ */ type("string"), answer: [/* @__PURE__ */ type("string"), "|", [/* @__PURE__ */ type("boolean"), "|", [/* @__PURE__ */ type("number"), "|", [/* @__PURE__ */ type("string").array(), "|", [/* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "|", { name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), "+": "reject" }]]]]], "+": "reject" }).array(), "+": "reject" },
  GetAtsUsersParameterCursor: /* @__PURE__ */ type("string"),
  GetAtsUsersParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAtsUsersParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsUsersParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsUsersParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsUsersParameterIds: /* @__PURE__ */ type("string"),
  GetAtsUsersParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsUsersParameterEmails: /* @__PURE__ */ type("string"),
  GetAtsUsersPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), status: /* @__PURE__ */ type.enumerated("ACTIVE", "INACTIVE").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), system_roles: /* @__PURE__ */ type({ remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), scope: /* @__PURE__ */ type.enumerated("SYSTEM", "JOB").or(/* @__PURE__ */ type("null")), unified_type: /* @__PURE__ */ type.enumerated("HIRING_MANAGER", "RECRUITER", "COORDINATOR", "SOURCER", "INTERVIEWER", "ADMIN").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetAtsRolesParameterCursor: /* @__PURE__ */ type("string"),
  GetAtsRolesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAtsRolesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsRolesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsRolesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsRolesParameterIds: /* @__PURE__ */ type("string"),
  GetAtsRolesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsRolesParameterScopes: /* @__PURE__ */ type("string"),
  GetAtsRolesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), scope: /* @__PURE__ */ type.enumerated("SYSTEM", "JOB").or(/* @__PURE__ */ type("null")), unified_type: /* @__PURE__ */ type.enumerated("HIRING_MANAGER", "RECRUITER", "COORDINATOR", "SOURCER", "INTERVIEWER", "ADMIN").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetAtsOffersParameterCursor: /* @__PURE__ */ type("string"),
  GetAtsOffersParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAtsOffersParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsOffersParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsOffersParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsOffersParameterIds: /* @__PURE__ */ type("string"),
  GetAtsOffersParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsOffersPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), status: /* @__PURE__ */ type.enumerated("ACCEPTED", "DECLINED", "SENT", "APPROVED", "DRAFT", "ABANDONED").or(/* @__PURE__ */ type("null")), employment_start_date: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), application_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), application: /* @__PURE__ */ type({ candidate: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email_addresses: /* @__PURE__ */ type({ "email_address?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), job: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetAtsRejectionReasonsParameterCursor: /* @__PURE__ */ type("string"),
  GetAtsRejectionReasonsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAtsRejectionReasonsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsRejectionReasonsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsRejectionReasonsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsRejectionReasonsParameterIds: /* @__PURE__ */ type("string"),
  GetAtsRejectionReasonsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsRejectionReasonsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetAtsInterviewsParameterCursor: /* @__PURE__ */ type("string"),
  GetAtsInterviewsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAtsInterviewsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAtsInterviewsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsInterviewsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetAtsInterviewsParameterIds: /* @__PURE__ */ type("string"),
  GetAtsInterviewsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAtsInterviewsParameterJobIds: /* @__PURE__ */ type("string"),
  GetAtsInterviewsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), starting_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), ending_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), "location?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), video_conferencing_url: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), application_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), stage_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), canceled: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), users: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "email?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), application: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), outcome: /* @__PURE__ */ type.enumerated("PENDING", "HIRED", "DECLINED").or(/* @__PURE__ */ type("null")), rejection_reason_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), candidate: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email_addresses: /* @__PURE__ */ type({ "email_address?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), job: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetAtsActionsAtsCreateCandidatePositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "attachment_restrictions?": /* @__PURE__ */ type({ total_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), types: { CV: [{ is_supported: /* @__PURE__ */ type("true"), min_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], COVER_LETTER: [{ is_supported: /* @__PURE__ */ type("true"), min_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], OTHER: [{ is_supported: /* @__PURE__ */ type("true"), min_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], "+": "reject" }, "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  GetAtsActionsAtsCreateApplicationPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "attachment_restrictions?": /* @__PURE__ */ type({ total_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), types: { CV: [{ is_supported: /* @__PURE__ */ type("true"), min_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], COVER_LETTER: [{ is_supported: /* @__PURE__ */ type("true"), min_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], OTHER: [{ is_supported: /* @__PURE__ */ type("true"), min_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], "+": "reject" }, "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  GetAtsActionsAtsAddApplicationAttachmentPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "attachment_restrictions?": /* @__PURE__ */ type({ types: { CV: [{ is_supported: /* @__PURE__ */ type("true"), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], COVER_LETTER: [{ is_supported: /* @__PURE__ */ type("true"), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], OTHER: [{ is_supported: /* @__PURE__ */ type("true"), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], "+": "reject" }, "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  GetAtsActionsAtsAddCandidateAttachmentPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "attachment_restrictions?": /* @__PURE__ */ type({ types: { CV: [{ is_supported: /* @__PURE__ */ type("true"), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], COVER_LETTER: [{ is_supported: /* @__PURE__ */ type("true"), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], OTHER: [{ is_supported: /* @__PURE__ */ type("true"), max_file_size_bytes: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accepted_mime_types: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { is_supported: /* @__PURE__ */ type("false"), "+": "reject" }], "+": "reject" }, "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PostAtsImportTrackedApplicationPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[1-9A-HJ-NP-Za-km-z]+$").test(s)), tracked_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), imported_id: { "erecruiter?": [{ id_type: /* @__PURE__ */ type("'application_and_job_remote_ids'"), application_remote_id: /* @__PURE__ */ type("string"), job_remote_id: /* @__PURE__ */ type("string"), "+": "reject" }, "|", { id_type: /* @__PURE__ */ type("'application_and_candidate_remote_ids'"), candidate_remote_id: /* @__PURE__ */ type("string"), application_remote_id: /* @__PURE__ */ type("string"), "+": "reject" }], "successfactors?": { id_type: /* @__PURE__ */ type("'application_remote_id'"), application_remote_id: /* @__PURE__ */ type("string"), "+": "reject" }, "recruitee?": { id_type: /* @__PURE__ */ type("'placement_id'"), placement_id: /* @__PURE__ */ type("string"), "+": "reject" }, "greenhouse?": { id_type: /* @__PURE__ */ type("'application_id'"), application_id: /* @__PURE__ */ type("string"), "+": "reject" }, "onlyfy?": { id_type: /* @__PURE__ */ type("'application_id'"), application_id: /* @__PURE__ */ type("string"), "+": "reject" }, "smartrecruiters?": { id_type: /* @__PURE__ */ type("'candidate_and_job_remote_ids'"), candidate_remote_id: /* @__PURE__ */ type("string"), job_remote_id: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostAtsImportTrackedApplicationRequestBody: { "erecruiter?": [{ id_type: /* @__PURE__ */ type("'application_and_job_remote_ids'"), application_remote_id: /* @__PURE__ */ type("string"), job_remote_id: /* @__PURE__ */ type("string"), "+": "reject" }, "|", { id_type: /* @__PURE__ */ type("'application_and_candidate_remote_ids'"), candidate_remote_id: /* @__PURE__ */ type("string"), application_remote_id: /* @__PURE__ */ type("string"), "+": "reject" }], "successfactors?": { id_type: /* @__PURE__ */ type("'application_remote_id'"), application_remote_id: /* @__PURE__ */ type("string"), "+": "reject" }, "recruitee?": { id_type: /* @__PURE__ */ type("'placement_id'"), placement_id: /* @__PURE__ */ type("string"), "+": "reject" }, "greenhouse?": { id_type: /* @__PURE__ */ type("'application_id'"), application_id: /* @__PURE__ */ type("string"), "+": "reject" }, "onlyfy?": { id_type: /* @__PURE__ */ type("'application_id'"), application_id: /* @__PURE__ */ type("string"), "+": "reject" }, "smartrecruiters?": { id_type: /* @__PURE__ */ type("'candidate_and_job_remote_ids'"), candidate_remote_id: /* @__PURE__ */ type("string"), job_remote_id: /* @__PURE__ */ type("string"), "+": "reject" }, tracked_at: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)).or(/* @__PURE__ */ type("null")), "+": "reject" },
  PostAtsCustomAvionteSyncedJobsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" },
  PostAtsCustomAvionteSyncedJobsRequestBody: { job_remote_id: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d+$").test(s)), "+": "reject" },
  DeleteAtsCustomAvionteSyncedJobsJobRemoteIdParameterJobRemoteId: /* @__PURE__ */ type("string"),
  DeleteAtsCustomAvionteSyncedJobsJobRemoteIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" },
  DeleteAtsCustomAvionteSyncedJobsJobRemoteIdRequestBody: { "+": "reject" },
  GetAssessmentPackagesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { packages: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string"), description: /* @__PURE__ */ type("string"), updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type.enumerated("BEHAVIORAL", "VIDEO_INTERVIEW", "SKILLS_TEST", "BACKGROUND_CHECK", "REFERENCE_CHECK").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PutAssessmentPackagesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PutAssessmentPackagesRequestBody: { packages: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("BEHAVIORAL", "VIDEO_INTERVIEW", "SKILLS_TEST", "BACKGROUND_CHECK", "REFERENCE_CHECK"), name: /* @__PURE__ */ type("string"), description: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  GetAssessmentOrdersParameterCursor: /* @__PURE__ */ type("string"),
  GetAssessmentOrdersParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAssessmentOrdersParameterIds: /* @__PURE__ */ type("string"),
  GetAssessmentOrdersParameterStatuses: /* @__PURE__ */ type("string"),
  GetAssessmentOrdersParameterCreatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetAssessmentOrdersPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), package_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type.enumerated("OPEN", "COMPLETED", "CANCELLED", "REJECTED"), candidate: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email: /* @__PURE__ */ type("string.email"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), phone: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, application: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, job: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_code: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), location: /* @__PURE__ */ type({ "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), hiring_team: /* @__PURE__ */ type({ remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), hiring_team_roles: /* @__PURE__ */ type.enumerated("RECRUITER", "HIRING_MANAGER").array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetAssessmentOrdersOpenParameterCursor: /* @__PURE__ */ type("string"),
  GetAssessmentOrdersOpenParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAssessmentOrdersOpenPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), package_id: /* @__PURE__ */ type("string"), candidate: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email: /* @__PURE__ */ type("string.email"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), phone: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, application: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, job: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_code: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), location: /* @__PURE__ */ type({ "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), hiring_team: /* @__PURE__ */ type({ remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), hiring_team_roles: /* @__PURE__ */ type.enumerated("RECRUITER", "HIRING_MANAGER").array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PutAssessmentOrdersAssessmentOrderIdResultParameterAssessmentOrderId: /* @__PURE__ */ type("string"),
  PutAssessmentOrdersAssessmentOrderIdResultPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PutAssessmentOrdersAssessmentOrderIdResultRequestBody: { status: /* @__PURE__ */ type.enumerated("COMPLETED", "CANCELLED", "OPEN"), result_url: /* @__PURE__ */ type("string.url"), "completed_at?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "score?": /* @__PURE__ */ type("number"), "max_score?": /* @__PURE__ */ type("number"), attributes: /* @__PURE__ */ type([{ type: /* @__PURE__ */ type("'TEXT'"), label: /* @__PURE__ */ type("string"), value: /* @__PURE__ */ type("string"), "+": "reject" }, "|", { type: /* @__PURE__ */ type("'SUB_RESULT'"), id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), score: { value: /* @__PURE__ */ type("number"), max: /* @__PURE__ */ type("number >= 1"), "+": "reject" }, status: /* @__PURE__ */ type.enumerated("COMPLETED", "CANCELLED"), "+": "reject" }]).array(), attachments: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), "+": "reject" }).array().atMostLength(5), "remote_fields?": { "smartrecruiters?": { "scoreLabel?": /* @__PURE__ */ type("string"), "+": "reject" }, "recruitee?": { "subtitle?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" },
  GetLmsUsersParameterCursor: /* @__PURE__ */ type("string"),
  GetLmsUsersParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetLmsUsersParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetLmsUsersParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetLmsUsersParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetLmsUsersParameterIds: /* @__PURE__ */ type("string"),
  GetLmsUsersParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetLmsUsersParameterWorkEmails: /* @__PURE__ */ type("string"),
  GetLmsUsersPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), work_email: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), status: /* @__PURE__ */ type.enumerated("ACTIVE", "INACTIVE").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  GetLmsCourseProgressionsParameterCursor: /* @__PURE__ */ type("string"),
  GetLmsCourseProgressionsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetLmsCourseProgressionsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetLmsCourseProgressionsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetLmsCourseProgressionsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetLmsCourseProgressionsParameterIds: /* @__PURE__ */ type("string"),
  GetLmsCourseProgressionsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetLmsCourseProgressionsParameterUserIds: /* @__PURE__ */ type("string"),
  GetLmsCourseProgressionsParameterCourseIds: /* @__PURE__ */ type("string"),
  GetLmsCourseProgressionsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), user_id: /* @__PURE__ */ type("string"), course_revision_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type.enumerated("ENROLLED", "IN_PROGRESS", "COMPLETED", "DROPPED").or(/* @__PURE__ */ type("null")), enrolled_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), completed_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), user: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), work_email: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, course_revision: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), course: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostLmsCourseProgressionsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), user_id: /* @__PURE__ */ type("string"), course_revision_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type.enumerated("ENROLLED", "IN_PROGRESS", "COMPLETED", "DROPPED").or(/* @__PURE__ */ type("null")), enrolled_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), completed_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), user: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), work_email: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, course_revision: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), course: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostLmsCourseProgressionsRequestBody: { user_id: /* @__PURE__ */ type("string"), course_revision_id: /* @__PURE__ */ type("string"), "+": "reject" },
  PostLmsCourseProgressionsCourseProgressionIdCompleteParameterCourseProgressionId: /* @__PURE__ */ type("string"),
  PostLmsCourseProgressionsCourseProgressionIdCompletePositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), user_id: /* @__PURE__ */ type("string"), course_revision_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type.enumerated("ENROLLED", "IN_PROGRESS", "COMPLETED", "DROPPED").or(/* @__PURE__ */ type("null")), enrolled_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), completed_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), user: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), work_email: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, course_revision: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), course: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostLmsCourseProgressionsCourseProgressionIdCompleteRequestBody: { "completed_at?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)).or(/* @__PURE__ */ type("null")), "score?": /* @__PURE__ */ type("0 <= number.integer <= 100").or(/* @__PURE__ */ type("null")), "+": "reject" },
  GetLmsCoursesParameterCursor: /* @__PURE__ */ type("string"),
  GetLmsCoursesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetLmsCoursesParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetLmsCoursesParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetLmsCoursesParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetLmsCoursesParameterIds: /* @__PURE__ */ type("string"),
  GetLmsCoursesParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetLmsCoursesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), provider_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), origin_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), provider: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), revisions: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), course_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_url: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), status: /* @__PURE__ */ type.enumerated("ACTIVE", "INACTIVE").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), skill_assignments: /* @__PURE__ */ type({ skill: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostLmsCoursesBulkPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { task_id: /* @__PURE__ */ type("string"), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostLmsCoursesBulkRequestBody: { items: /* @__PURE__ */ type({ origin_id: /* @__PURE__ */ type("string"), course: { type: /* @__PURE__ */ type("'EXTERNAL'"), title: /* @__PURE__ */ type("string"), "description?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), course_url: /* @__PURE__ */ type("string"), "thumbnail_url?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "duration?": /* @__PURE__ */ type("number.integer > 0").or(/* @__PURE__ */ type("null")), "languages?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[a-z]{2,3}(-[A-Z]{2})?$").test(s)).array().or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }).array(), "+": "reject" },
  GetLmsCoursesBulkTaskIdParameterTaskId: /* @__PURE__ */ type("string"),
  GetLmsCoursesBulkTaskIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: [{ task_id: /* @__PURE__ */ type("string"), created_at: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type("'PENDING'"), completed_at: /* @__PURE__ */ type("null"), "+": "reject" }, "|", [{ task_id: /* @__PURE__ */ type("string"), created_at: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type("'COMPLETED'"), data: /* @__PURE__ */ type([{ origin_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type("'SUCCEEDED'"), data: { id: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "|", { origin_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type("'FAILED'"), error: { code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS", "LMS.COURSE_UPDATE_NOT_SUPPORTED", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }]).array(), completed_at: /* @__PURE__ */ type("string.date"), "+": "reject" }, "|", { task_id: /* @__PURE__ */ type("string"), created_at: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type("'FAILED'"), error: { code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS", "LMS.COURSE_UPDATE_NOT_SUPPORTED", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, completed_at: /* @__PURE__ */ type("string.date"), "+": "reject" }]], "+": "reject" },
  PostLmsCoursesCourseIdDeactivateParameterCourseId: /* @__PURE__ */ type("string"),
  PostLmsCoursesCourseIdDeactivatePositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), provider_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), origin_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), provider: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), revisions: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), course_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_url: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), status: /* @__PURE__ */ type.enumerated("ACTIVE", "INACTIVE").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), skill_assignments: /* @__PURE__ */ type({ skill: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostLmsCoursesCourseIdDeactivateRequestBody: { "+": "reject" },
  GetLmsSkillsParameterCursor: /* @__PURE__ */ type("string"),
  GetLmsSkillsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetLmsSkillsParameterUpdatedAfter: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)),
  GetLmsSkillsParameterIncludeDeleted: /* @__PURE__ */ type.enumerated("true", "false"),
  GetLmsSkillsParameterIgnoreUnsupportedFilters: /* @__PURE__ */ type.enumerated("true", "false"),
  GetLmsSkillsParameterIds: /* @__PURE__ */ type("string"),
  GetLmsSkillsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetLmsSkillsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostAiApplyCareerSitesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" },
  PostAiApplyCareerSitesRequestBody: { label: /* @__PURE__ */ type("string"), "+": "reject" },
  GetAiApplyCareerSitesParameterCursor: /* @__PURE__ */ type("string"),
  GetAiApplyCareerSitesParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAiApplyCareerSitesParameterIds: /* @__PURE__ */ type("string"),
  GetAiApplyCareerSitesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "+": "reject" }).array(), next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  GetAiApplyPostingsParameterCursor: /* @__PURE__ */ type("string"),
  GetAiApplyPostingsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAiApplyPostingsParameterIds: /* @__PURE__ */ type("string"),
  GetAiApplyPostingsParameterCareerSiteIds: /* @__PURE__ */ type("string"),
  GetAiApplyPostingsParameterJobCodes: /* @__PURE__ */ type("string"),
  GetAiApplyPostingsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), career_site: { id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "+": "reject" }, url: /* @__PURE__ */ type("string"), job_code: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), created_at: /* @__PURE__ */ type("string.date"), updated_at: /* @__PURE__ */ type("string.date"), archived_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), archived_reason: /* @__PURE__ */ type.enumerated("JOB_POSTING_TAKEN_OFFLINE", "MANUAL_ARCHIVE", "REMOVED_FROM_JOB_FEED").or(/* @__PURE__ */ type("null")), availability: /* @__PURE__ */ type.enumerated("APPLYABLE", "PENDING", "ARCHIVED", "UNAVAILABLE"), "+": "reject" }).array(), next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PostAiApplyPostingsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), career_site: { id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "+": "reject" }, url: /* @__PURE__ */ type("string"), job_code: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), created_at: /* @__PURE__ */ type("string.date"), updated_at: /* @__PURE__ */ type("string.date"), archived_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), archived_reason: /* @__PURE__ */ type.enumerated("JOB_POSTING_TAKEN_OFFLINE", "MANUAL_ARCHIVE", "REMOVED_FROM_JOB_FEED").or(/* @__PURE__ */ type("null")), availability: /* @__PURE__ */ type.enumerated("APPLYABLE", "PENDING", "ARCHIVED", "UNAVAILABLE"), "+": "reject" }, "+": "reject" },
  PostAiApplyPostingsRequestBody: { url: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^https?:\\/\\/").test(s)), "job_code?": /* @__PURE__ */ type("string"), "location?": /* @__PURE__ */ type({ country: /* @__PURE__ */ type.enumerated("AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI", "VN", "VU", "WF", "WS", "YE", "YT", "ZA", "ZM", "ZW"), "postal_code?": /* @__PURE__ */ type("string"), "+": "reject" }).or(/* @__PURE__ */ type("null")), career_site_id: /* @__PURE__ */ type("string"), "+": "reject" },
  PostAiApplyPostingsPostingIdInquireParameterPostingId: /* @__PURE__ */ type("string"),
  PostAiApplyPostingsPostingIdInquirePositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { application_form: /* @__PURE__ */ type([{ block_type: /* @__PURE__ */ type("'QUESTION'"), question_id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), required: /* @__PURE__ */ type("boolean"), category: /* @__PURE__ */ type("'EEO'").or(/* @__PURE__ */ type("null")), question_type: /* @__PURE__ */ type.enumerated("TEXT", "NUMBER", "BOOLEAN", "FILE", "DATE", "SINGLE_SELECT", "MULTI_SELECT"), unified_key: /* @__PURE__ */ type.enumerated("EMAIL", "RESIDENCE_TYPE", "RESIDENCE_FULL_STRING", "RESIDENCE_COUNTRY", "RESIDENCE_CITY", "RESIDENCE_STATE", "RESIDENCE_LINE_1", "RESIDENCE_LINE_2", "RESIDENCE_ZIP_CODE", "APPLICANT_POOL_CONSENT", "TERMS_AND_CONDITIONS", "FIRST_NAME", "LAST_NAME", "FULL_NAME", "GENDER", "EXPECTED_START_DATE", "RESUME", "BIRTH_DATE", "PHONE_NUMBER_TYPE", "FULL_PHONE_NUMBER", "PHONE_COUNTRY_CODE", "PHONE_NATIONAL_NUMBER", "PHONE_EXTENSION").or(/* @__PURE__ */ type("null")), options: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), unified_key: /* @__PURE__ */ type.enumerated("HOME", "WORK", "MAILING", "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI", "VN", "VU", "WF", "WS", "YE", "YT", "ZA", "ZM", "ZW", "MALE", "FEMALE", "NON_BINARY", "NOT_SPECIFIED", "MOBILE", "LANDLINE", "SOURCE_OTHER", "SOURCE_OTHER_JOB_BOARD").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), display_when: /* @__PURE__ */ type({ question_id: /* @__PURE__ */ type("string"), answer_equals: [[/* @__PURE__ */ type("string"), "|", [/* @__PURE__ */ type("string").array(), "|", [/* @__PURE__ */ type("number"), "|", [/* @__PURE__ */ type("boolean"), "|", { name: /* @__PURE__ */ type("string"), content_type: /* @__PURE__ */ type("string"), data: /* @__PURE__ */ type("unknown"), "+": "reject" }]]]], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type("string").array().allows(data), /* @__PURE__ */ type("number").allows(data), /* @__PURE__ */ type("boolean").allows(data), /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string"), content_type: /* @__PURE__ */ type("string"), data: /* @__PURE__ */ type("unknown") }).onUndeclaredKey("reject").allows(data)].filter(Boolean).length === 1], "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "|", { block_type: /* @__PURE__ */ type("'SECTION'"), label: /* @__PURE__ */ type("string"), children: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).array(), "+": "reject" }]).array(), submission_token: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" },
  PostAiApplyPostingsPostingIdInquireRequestBody: { "+": "reject" },
  PostAiApplyApplyPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), posting_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type("string"), created_at: /* @__PURE__ */ type("string.date"), updated_at: /* @__PURE__ */ type("string.date"), "+": "reject" }, "+": "reject" },
  PostAiApplyApplyRequestBody: { submission_token: /* @__PURE__ */ type("string"), candidate_email: /* @__PURE__ */ type("string.email"), "query_params?": { "[string]": /* @__PURE__ */ type("string") }, screening_question_answers: /* @__PURE__ */ type({ question_id: /* @__PURE__ */ type("string"), answer: [[/* @__PURE__ */ type("string"), "|", [/* @__PURE__ */ type("string").array(), "|", [/* @__PURE__ */ type("number"), "|", [/* @__PURE__ */ type("boolean"), "|", { name: /* @__PURE__ */ type("string"), content_type: /* @__PURE__ */ type("string"), data: /* @__PURE__ */ type("string"), "+": "reject" }]]]], ":", (data) => [/* @__PURE__ */ type("string").allows(data), /* @__PURE__ */ type("string").array().allows(data), /* @__PURE__ */ type("number").allows(data), /* @__PURE__ */ type("boolean").allows(data), /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string"), content_type: /* @__PURE__ */ type("string"), data: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject").allows(data)].filter(Boolean).length === 1], "+": "reject" }).array(), "additional_clicks?": /* @__PURE__ */ type("0 <= number.integer <= 30"), "additional_clicks_scatter_duration?": /* @__PURE__ */ type("number.integer >= 1"), "+": "reject" },
  GetAiApplyApplicationsParameterCursor: /* @__PURE__ */ type("string"),
  GetAiApplyApplicationsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAiApplyApplicationsParameterIds: /* @__PURE__ */ type("string"),
  GetAiApplyApplicationsParameterJobPostingIds: /* @__PURE__ */ type("string"),
  GetAiApplyApplicationsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), job_posting_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type.enumerated("SUBMITTED", "DUPLICATE", "PENDING", "FAILED"), created_at: /* @__PURE__ */ type("string.date"), updated_at: /* @__PURE__ */ type("string.date"), "+": "reject" }).array(), next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  GetAiApplyUnifiedApiJobsParameterCursor: /* @__PURE__ */ type("string"),
  GetAiApplyUnifiedApiJobsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 5"),
  GetAiApplyUnifiedApiJobsParameterIds: /* @__PURE__ */ type("string"),
  GetAiApplyUnifiedApiJobsParameterRemoteIds: /* @__PURE__ */ type("string"),
  GetAiApplyUnifiedApiJobsParameterJobCodes: /* @__PURE__ */ type("string"),
  GetAiApplyUnifiedApiJobsParameterCareerSiteIds: /* @__PURE__ */ type("string"),
  GetAiApplyUnifiedApiJobsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_code: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), confidential: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), weekly_hours: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), category: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), department: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), post_url: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), experience_level: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), salary_amount: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), salary_amount_from: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), salary_amount_to: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), salary_currency: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).array(), opened_at: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s)).or(/* @__PURE__ */ type("null")), closed_at: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s)).or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s)).or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s)).or(/* @__PURE__ */ type("null")), contact_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s)), remote_deleted_at: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s)).or(/* @__PURE__ */ type("null")), remote_url: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), stages: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).array(), screening_questions: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "format?": [{ "display_type?": /* @__PURE__ */ type.enumerated("SINGLE_LINE", "MULTI_LINE", "EMAIL", "URL").or(/* @__PURE__ */ type("null")), "max_length?": /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'TEXT'"), "+": "reject" }, "|", [{ display_type: /* @__PURE__ */ type.enumerated("SLIDER", "FIELD").or(/* @__PURE__ */ type("null")), "max?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "min?": /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'NUMBER'"), "+": "reject" }, "|", [{ "accepted_mime_types?": /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), "max_file_size_bytes?": /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("'FILE'"), "+": "reject" }, "|", [{ "display_type?": /* @__PURE__ */ type.enumerated("DROPDOWN", "RADIO").or(/* @__PURE__ */ type("null")), options: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), "remote_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string"), "+": "reject" }).array(), type: /* @__PURE__ */ type("'SINGLE_SELECT'"), "+": "reject" }, "|", [{ type: /* @__PURE__ */ type("'BOOLEAN'"), "+": "reject" }, "|", [{ type: /* @__PURE__ */ type("'DATE'"), "+": "reject" }, "|", [{ options: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), "remote_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string"), "+": "reject" }).array(), type: /* @__PURE__ */ type("'MULTI_SELECT'"), "+": "reject" }, "|", [{ type: /* @__PURE__ */ type("'INFORMATION'"), "+": "reject" }, "|", [{ "raw_question?": /* @__PURE__ */ type("unknown"), type: /* @__PURE__ */ type("'UNKNOWN'"), "+": "reject" }, "|", /* @__PURE__ */ type("null")]]]]]]]]], category: /* @__PURE__ */ type("'EEO'").or(/* @__PURE__ */ type("null")), "index?": /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), required: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), "precondition_question_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), precondition_options: [/* @__PURE__ */ type("string").array(), "|", [/* @__PURE__ */ type("boolean").array(), "|", /* @__PURE__ */ type("null")]], "+": "reject" }).array().or(/* @__PURE__ */ type("null")), job_postings: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).array(), hiring_team: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).array(), "employment_type?": [/* @__PURE__ */ type.enumerated("FULL_TIME", "PART_TIME", "CONTRACT", "SEASONAL", "INTERNSHIP"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], "status?": [/* @__PURE__ */ type.enumerated("OPEN", "CLOSED", "DRAFT", "ARCHIVED"), "|", [/* @__PURE__ */ type("string"), "|", /* @__PURE__ */ type("null")]], visibility: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_work_status: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), salary_period: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "location?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PostAiApplyUnifiedApiJobsJobIdApplicationsParameterJobId: /* @__PURE__ */ type("string"),
  PostAiApplyUnifiedApiJobsJobIdApplicationsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), outcome: /* @__PURE__ */ type.enumerated("PENDING", "HIRED", "DECLINED").or(/* @__PURE__ */ type("null")), rejection_reason_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), rejected_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), current_stage_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), candidate_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), screening_question_answers: /* @__PURE__ */ type([{ answer: { content: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'TEXT'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { choice: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'SINGLE_SELECT'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { choices: /* @__PURE__ */ type("string").array(), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'MULTI_SELECT'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { checked: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'BOOLEAN'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { number: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'NUMBER'"), "+": "reject" }, "+": "reject" }, "|", [{ answer: { date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$").test(s)).or(/* @__PURE__ */ type("null")), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'DATE'"), "+": "reject" }, "+": "reject" }, "|", { answer: { "raw?": /* @__PURE__ */ type("null"), "+": "reject" }, question: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'UNKNOWN'"), "+": "reject" }, "+": "reject" }]]]]]]).array().or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), current_stage: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), index: /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), job: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string"), "+": "reject" }).or(/* @__PURE__ */ type("null")), candidate: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), remote_id: /* @__PURE__ */ type("string"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), company: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), confidential: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), source: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), phone_numbers: /* @__PURE__ */ type({ phone_number: /* @__PURE__ */ type("string"), "type?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), email_addresses: /* @__PURE__ */ type({ "email_address?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), type: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), social_media: /* @__PURE__ */ type({ "link?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "type?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "username?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), "location?": /* @__PURE__ */ type({ "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), custom_fields: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), integration_fields: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), key: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("DEFAULT", "CUSTOM"), "value?": /* @__PURE__ */ type("null"), label: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), remote_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")), remote_created_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_updated_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), remote_data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }).or(/* @__PURE__ */ type("null")), changed_at: /* @__PURE__ */ type("string.date"), remote_deleted_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), tags: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }).or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PostAiApplyUnifiedApiJobsJobIdApplicationsRequestBody: { "stage_id?": /* @__PURE__ */ type("string"), candidate: { first_name: /* @__PURE__ */ type("string"), last_name: /* @__PURE__ */ type("string"), email_address: /* @__PURE__ */ type("string.email"), "additional_email_addresses?": /* @__PURE__ */ type({ type: /* @__PURE__ */ type.enumerated("PERSONAL", "WORK", "OTHER"), email_address: /* @__PURE__ */ type("string.email"), "+": "reject" }).array(), "company?": /* @__PURE__ */ type("string"), "title?": /* @__PURE__ */ type("string"), "phone_number?": /* @__PURE__ */ type("string"), "additional_phone_numbers?": /* @__PURE__ */ type({ type: /* @__PURE__ */ type.enumerated("PERSONAL", "WORK", "OTHER"), phone_number: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "location?": { "city?": /* @__PURE__ */ type("string"), country: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[A-Z]{2}$").test(s)), "state?": /* @__PURE__ */ type("string"), "street_1?": /* @__PURE__ */ type("string"), "zip_code?": /* @__PURE__ */ type("string"), "+": "reject" }, "gender?": /* @__PURE__ */ type.enumerated("MALE", "FEMALE", "OTHER"), "availability_date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "salary_expectations?": { period: /* @__PURE__ */ type.enumerated("MONTH", "YEAR"), amount: /* @__PURE__ */ type("number"), "+": "reject" }, social_links: /* @__PURE__ */ type({ url: /* @__PURE__ */ type("string.url"), "+": "reject" }).array(), "+": "reject" }, attachments: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("CV", "COVER_LETTER", "OTHER"), "+": "reject" }).array(), "source?": { "name?": /* @__PURE__ */ type("string"), "unified_key?": /* @__PURE__ */ type("string"), "id?": /* @__PURE__ */ type("string"), "+": "reject" }, "sourced_by?": { user_id: /* @__PURE__ */ type("string"), "+": "reject" }, "gdpr_consent?": { "expires_at?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "given?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "remote_fields?": /* @__PURE__ */ type({ "successfactors?": { "Candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "JobApplication?": { "[string]": /* @__PURE__ */ type("unknown") }, "copyJobApplicationAttachments?": /* @__PURE__ */ type("boolean"), "update_existing_candidate?": /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), "+": "reject" }, "personio?": { "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "talentsoft?": { "applicant?": { "[string]": /* @__PURE__ */ type("unknown") }, "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "teamtailor?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "application?": { "attributes?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "+": "reject" }, "greenhouse?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "lever?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "workable?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "workday?": { "Candidate_Data?": { "Name_Detail_Data?": { "Middle_Name?": /* @__PURE__ */ type("string"), "Social_Suffix_Reference?": { Predefined_Name_Component_ID: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "Language_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Job_Application_Data?": { "Job_Applied_To_Data?": { "Global_Personal_Information_Data?": { "Date_of_Birth?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "Resume_Data?": { "Education_Data?": /* @__PURE__ */ type({ "School_Name?": /* @__PURE__ */ type("string"), "First_Year_Attended?": /* @__PURE__ */ type("number"), "Last_Year_Attended?": /* @__PURE__ */ type("number"), "Field_of_Study_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Degree_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Grade_Average?": /* @__PURE__ */ type("string"), "+": "reject" }).array(), "Skill_Data?": /* @__PURE__ */ type({ "Skill_Name?": /* @__PURE__ */ type("string"), "+": "reject" }).array(), "Language_Data?": /* @__PURE__ */ type({ "Language_Reference?": { "WID?": /* @__PURE__ */ type("string"), "+": "reject" }, "Language?": { "Native?": /* @__PURE__ */ type("boolean"), Language_Ability: /* @__PURE__ */ type({ "Language_Ability_Data?": { "Language_Proficiency_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "Language_Ability_Type_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" }).array(), "+": "reject" }, "+": "reject" }).array(), "Experience_Data?": /* @__PURE__ */ type({ Company_Name: /* @__PURE__ */ type("string"), Title: /* @__PURE__ */ type("string"), "Location?": /* @__PURE__ */ type("string"), Start_Date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "End_Date?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "Currently_Work_Here?": /* @__PURE__ */ type("boolean"), "Description?": /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" }, "+": "reject" }, "Contact_Data?": { "Location_Data?": { "Address_Line_1?": /* @__PURE__ */ type("string"), "Address_Line_2?": /* @__PURE__ */ type("string"), "Region_Subdivision_1?": /* @__PURE__ */ type("string"), "Country_Region_Reference?": { Country_Region_ID: /* @__PURE__ */ type("string"), "+": "reject" }, "Country_City_Reference?": { WID: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "+": "reject" }, "Worker_Reference?": { "WID?": /* @__PURE__ */ type("string"), "Employee_ID?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "Override_Source_Reference_WID?": /* @__PURE__ */ type("string"), "+": "reject" }, "zohorecruit?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "bullhorn?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "job_submission?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "smartrecruiters?": { "candidate_with_questions?": { "[string]": /* @__PURE__ */ type("unknown") }, "candidate_without_questions?": { "[string]": /* @__PURE__ */ type("unknown") }, "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "consent_decisions?": { "SINGLE?": /* @__PURE__ */ type("boolean"), "SMART_RECRUIT?": /* @__PURE__ */ type("boolean"), "SMART_CRM?": /* @__PURE__ */ type("boolean"), "SMART_MESSAGE_SMS?": /* @__PURE__ */ type("boolean"), "SMART_MESSAGE_WHATSAPP?": /* @__PURE__ */ type("boolean"), "+": "reject" }, "+": "reject" }, "talentadore?": { "applications?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "guidecom?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "dvinci?": { "application?": { "[string]": /* @__PURE__ */ type("unknown") }, "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "hrworks?": { "jobApplication?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "jobylon?": { "application?": { "message?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "avature?": { "workflow?": { "step?": { id: /* @__PURE__ */ type("number.integer"), "+": "reject" }, "+": "reject" }, "+": "reject" }, "recruitee?": { "candidate?": { "cover_letter_text?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "rexx?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "umantis?": { "person?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "piloga?": { "candidate?": { "street?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }, "pinpoint?": { "candidate?": { "[string]": /* @__PURE__ */ type("unknown") }, "+": "reject" }, "covetorest?": { "candidate?": { "mandant?": /* @__PURE__ */ type("number"), "+": "reject" }, "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "greenhouse?": { "post_headers?": { "On-Behalf-Of?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "workable?": { "on_behalf_of_user_remote_id?": /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" }).onUndeclaredKey("ignore")).onUndeclaredKey("reject"), "screening_question_answers?": /* @__PURE__ */ type({ question_id: /* @__PURE__ */ type("string"), answer: [/* @__PURE__ */ type("string"), "|", [/* @__PURE__ */ type("boolean"), "|", [/* @__PURE__ */ type("number"), "|", [/* @__PURE__ */ type("string").array(), "|", [/* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "|", { name: /* @__PURE__ */ type("string"), "content_type?": /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w.-]+\\/[\\w.-]+$").test(s)), "data_url?": /* @__PURE__ */ type("string.url"), "data?": /* @__PURE__ */ type("string"), "+": "reject" }]]]]], "+": "reject" }).array(), "query_params?": { "[string]": /* @__PURE__ */ type("string") }, "+": "reject" },
  GetAiApplyJobFeedsParameterCursor: /* @__PURE__ */ type("string"),
  GetAiApplyJobFeedsParameterPageSize: /* @__PURE__ */ type("1 <= number.integer <= 250"),
  GetAiApplyJobFeedsParameterIds: /* @__PURE__ */ type("string"),
  GetAiApplyJobFeedsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { results: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "+": "reject" }).array(), next: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" },
  PostAiApplyJobFeedsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "+": "reject" }, "+": "reject" },
  PostAiApplyJobFeedsRequestBody: { label: /* @__PURE__ */ type("string >= 1"), "+": "reject" },
  PostConnectCreateLinkPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { link: /* @__PURE__ */ type("string.url"), "+": "reject" }, "+": "reject" },
  PostConnectCreateLinkRequestBody: { end_user_email: /* @__PURE__ */ type("string.email"), end_user_organization_name: /* @__PURE__ */ type("string >= 1"), "end_user_origin_id?": /* @__PURE__ */ type("string >= 1").or(/* @__PURE__ */ type("null")), "remote_environment?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), integration_category: /* @__PURE__ */ type.enumerated("HRIS", "ATS", "ASSESSMENT", "LMS"), "integration_tool?": /* @__PURE__ */ type.enumerated("workday", "successfactors", "smartrecruiters", "factorial", "oraclerecruiting", "lever", "icims", "cornerstonetalentlink", "recruitee", "recruiterflow", "greenhouse", "greenhousejobboard", "teamtailor", "teamtailorjobboards", "ashby", "talentsoft", "talentsoftcustomer", "concludis", "talention", "piloga", "onlyfy", "personio", "ukgpro", "ukgready", "adpworkforcenow", "taleo", "rexx", "afas", "bamboohr", "bullhorn", "bullhornlogin", "workable", "jobvite", "fountain", "softgarden", "softgardenpartner", "pinpoint", "welcometothejungle", "dvinci", "dvinciadmin", "join", "sagehr", "traffit", "erecruiter", "abacusumantis", "umantis", "jobylon", "taleez", "hrworks", "otys", "zohorecruit", "ceipal", "eploy", "jobdiva", "careerplug", "perview", "eightfold", "paylocity", "paycor", "avature", "apploi", "phenom", "paradox", "heyrecruit", "recruhr", "recruitcrm", "jazzhr", "bite", "brassring", "homerun", "mysolution", "carerix", "hroffice", "talentclue", "inrecruiting", "ubeeo", "connexys", "hr4you", "cornerstoneondemand", "zvooverecruit", "odoo", "comeet", "compleet", "compleetpitcher", "gem", "laura", "covetorest", "coveto", "mercury", "crelate", "manatal", "avionte", "mhmhr", "asymbl", "breezyhr", "flatchr", "dayforce", "digitalrecruiters", "applicantstack", "reachmee", "talentadore", "sandbox", "guidecom", "spott", "loxo", "kula", "workdaycustomreport", "workdaycustomreportsftp", "ukgprowfm", "payfitcustomer", "payfitpartner", "payfit", "employmenthero", "fourth", "kenjo", "heavenhr", "hibob", "cezannehr", "entraid", "azuread", "googleworkspace", "nmbrs", "deel", "remotecom", "iriscascade", "okta", "sagepeople", "humaans", "eurecia", "oraclehcm", "officient", "sesamehr", "charliehr", "abacus", "zohopeople", "gusto", "breathehr", "catalystone", "mirus", "alexishr", "simployer", "peple", "youserve", "hansalog", "lattice", "latticetalent", "hoorayhr", "trinet", "trinetpeo", "namely", "paycom", "insperity", "paychex", "rippling", "sapling", "peoplehr", "lucca", "zelt", "planday", "boondmanager", "haileyhr", "silae", "oysterhr", "kiwihr", "square", "perbilityhelix", "leapsome", "loket", "workforcecom", "peoplefirst", "sdworx", "itrent", "absenceio", "a3innuvanomina", "scim", "datevlauds", "datevhr", "datev", "datevlug", "sympa", "youforce", "nibelis", "peoplexd", "sftp", "sftpfetch", "360learning", "talentlms", "udemy", "linkedinlearning", "moodle").or(/* @__PURE__ */ type("null")), language: /* @__PURE__ */ type.enumerated("en", "de", "fr", "it", "es").or(/* @__PURE__ */ type("null")), "scope_config_id?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), enable_filtering: "boolean = false", enable_field_mapping: "boolean = false", link_type: /* @__PURE__ */ type.enumerated("EMBEDDED", "MAGIC_LINK"), "+": "reject" },
  GetConnectIntegrationByTokenTokenParameterToken: /* @__PURE__ */ type("string"),
  GetConnectIntegrationByTokenTokenPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { tool: /* @__PURE__ */ type("string"), id: /* @__PURE__ */ type("string"), end_user_origin_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), end_user_organization_name: /* @__PURE__ */ type("string"), end_user_email: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), setup_status: /* @__PURE__ */ type.enumerated("INCOMPLETE", "FINAL_SYNC_PENDING", "COMPLETED"), "+": "reject" }, "+": "reject" },
  PostConnectActivateIntegrationPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { tool: /* @__PURE__ */ type("string"), id: /* @__PURE__ */ type("string"), end_user_origin_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), end_user_organization_name: /* @__PURE__ */ type("string"), end_user_email: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?!\\.)(?!.*\\.\\.)([\\w'+-.]*)[\\w+-]@([\\da-z][\\da-z-]*\\.)+[a-z]{2,}$").test(s)).or(/* @__PURE__ */ type("null")), setup_status: /* @__PURE__ */ type.enumerated("INCOMPLETE", "FINAL_SYNC_PENDING", "COMPLETED"), "+": "reject" }, "+": "reject" },
  PostConnectActivateIntegrationRequestBody: { token: /* @__PURE__ */ type("string"), "+": "reject" },
  GetCustomDatevSystemInformationPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { consultant_number: /* @__PURE__ */ type("1000 <= number <= 9999999"), client_number: /* @__PURE__ */ type("1 <= number <= 99999"), target_system: /* @__PURE__ */ type.enumerated("LODAS", "LuG"), "+": "reject" }, "+": "reject" },
  PostCustomDatevPassthroughPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostCustomDatevPassthroughRequestBody: { file_content: /* @__PURE__ */ type("string >= 1"), accounting_month: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), target_system: /* @__PURE__ */ type.enumerated("LODAS", "LuG"), file_type: /* @__PURE__ */ type.enumerated("STAMMDATEN", "BEWEGUNGSDATEN"), file_name: /* @__PURE__ */ type("string"), "+": "reject" },
  GetCustomDatevCheckEauPermissionPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { ready: /* @__PURE__ */ type("boolean"), "error?": /* @__PURE__ */ type("string"), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  GetCustomDatevEauRequestsEauIdParameterEauId: /* @__PURE__ */ type("string"),
  GetCustomDatevEauRequestsEauIdPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { raw: { source: /* @__PURE__ */ type("string"), start_work_incapacity: /* @__PURE__ */ type("string"), "collaboration_identifier?": /* @__PURE__ */ type("string"), feedbacks_from_health_insurance: /* @__PURE__ */ type({ guid: /* @__PURE__ */ type("string"), contact_person: /* @__PURE__ */ type({ "gender_contact_person?": /* @__PURE__ */ type.enumerated("M", "F", "X", "D").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string"), telephone: /* @__PURE__ */ type("string"), fax: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name1_health_insurance: /* @__PURE__ */ type("string"), "name2_health_insurance?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "name3_health_insurance?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), postal_code: /* @__PURE__ */ type("string"), city: /* @__PURE__ */ type("string"), street: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), house_number: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), incapacity_for_work: { start_work_incapacity_employer: /* @__PURE__ */ type("string"), start_work_incapacity_au: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), end_work_incapacity_au: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "actual_end_work_incapacity_au?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), date_of_diagnosis: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), flag_current_work_incapacity: /* @__PURE__ */ type("number").or(/* @__PURE__ */ type("null")), accident_at_work: /* @__PURE__ */ type("boolean"), assignment_accident_insurance_doctor: /* @__PURE__ */ type("boolean"), other_accident: /* @__PURE__ */ type("boolean"), "start_hospitalisation?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "end_hospitalisation?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), initial_certificate: /* @__PURE__ */ type("boolean"), automatic_feedback_until: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, error_block_list: /* @__PURE__ */ type({ origin: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), error_number: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), error_text: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), error_value: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).array().or(/* @__PURE__ */ type("null")), "+": "reject" }).array(), "+": "reject" }, "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  GetCustomDatevCheckDocumentPermissionPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: [{ ready: /* @__PURE__ */ type("boolean"), documents_granted: /* @__PURE__ */ type("string").array(), "+": "reject" }, "|", { ready: /* @__PURE__ */ type("boolean"), error: /* @__PURE__ */ type("string"), "+": "reject" }], warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  GetCustomDatevAvailableDocumentsParameterPeriod: /* @__PURE__ */ type("string"),
  GetCustomDatevAvailableDocumentsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { results: /* @__PURE__ */ type({ document_type: /* @__PURE__ */ type("string"), available_for_employees: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), remote_id: /* @__PURE__ */ type("string"), "+": "reject" }).array(), is_company_document: /* @__PURE__ */ type("boolean"), "+": "reject" }).array(), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostCustomDatevDownloadDocumentPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { data_url: /* @__PURE__ */ type("string.url"), file_name: /* @__PURE__ */ type("string"), content_type: /* @__PURE__ */ type("string"), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostCustomDatevDownloadDocumentRequestBody: { accounting_month: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), document_type: /* @__PURE__ */ type.enumerated("AANB", "ABEG", "BUBE", "DAWE", "KBNW", "KOST", "KOTR", "LKTO", "LOBN", "LJOE", "LOJE", "LOJO", "LOPE", "LOPN", "LOPS", "LORE", "LOWE", "LSTA", "LSTB", "LSTE", "PDAT", "PFAN", "PRZA", "SBNW", "SVNW", "WEAN", "ZABR", "ZAKF", "ZAUW"), employee_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" },
  PostCustomDatevEmployeesEmployeeIdDownloadDocumentParameterEmployeeId: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")),
  PostCustomDatevEmployeesEmployeeIdDownloadDocumentPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { data_url: /* @__PURE__ */ type("string.url"), file_name: /* @__PURE__ */ type("string"), content_type: /* @__PURE__ */ type("string"), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostCustomDatevEmployeesEmployeeIdDownloadDocumentRequestBody: { accounting_month: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), document_type: /* @__PURE__ */ type.enumerated("AANB", "ABEG", "BUBE", "DAWE", "KBNW", "KOST", "KOTR", "LKTO", "LOBN", "LJOE", "LOJE", "LOJO", "LOPE", "LOPN", "LOPS", "LORE", "LOWE", "LSTA", "LSTB", "LSTE", "PDAT", "PFAN", "PRZA", "SBNW", "SVNW", "WEAN", "ZABR", "ZAKF", "ZAUW"), "+": "reject" },
  PostCustomDatevEmployeesEmployeeIdEauRequestsParameterEmployeeId: /* @__PURE__ */ type("string"),
  PostCustomDatevEmployeesEmployeeIdEauRequestsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { eau_id: /* @__PURE__ */ type("string"), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostCustomDatevEmployeesEmployeeIdEauRequestsRequestBody: { start_work_incapacity: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}$").test(s)), "notification?": { email: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^[\\w!#$%&'*+/=?^`{|}~-]+(?:\\.[\\w!#$%&'*+/=?^`{|}~-]+)*@(?:[\\w-]+\\.)+[\\w-]{2,}$").test(s)), "+": "reject" }, "contact_person?": { gender: /* @__PURE__ */ type.enumerated("M", "W", "X", "D"), name: /* @__PURE__ */ type("0 <= string <= 30"), telephone: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("([\\d+])[\\d ()/-]+").test(s)), fax: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("([\\d+])[\\d ()/-]+").test(s)), email: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^(?=.{1,64}@)[\\w-]+(\\.[\\w-]+)*@[^-][\\dA-Za-z-]+(\\.[\\dA-Za-z-]+)*(\\.[A-Za-z]{2,})$").test(s)), company_name: /* @__PURE__ */ type("0 <= string <= 90"), postal_code: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("[\\dA-Za-z]*").test(s)), city: /* @__PURE__ */ type("0 <= string <= 34"), street: /* @__PURE__ */ type("0 <= string <= 33"), house_number: /* @__PURE__ */ type("0 <= string <= 9"), "+": "reject" }, "+": "reject" },
  PutCustomDatevEmployeesEmployeeIdPreparePayrollParameterEmployeeId: /* @__PURE__ */ type("string"),
  PutCustomDatevEmployeesEmployeeIdPreparePayrollPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PutCustomDatevEmployeesEmployeeIdPreparePayrollRequestBody: { payroll_run: { date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "+": "reject" }, hourly_payments: /* @__PURE__ */ type({ hours: /* @__PURE__ */ type("number"), lohnart: /* @__PURE__ */ type("number"), "+": "reject" }).array(), fixed_payments: /* @__PURE__ */ type({ amount: /* @__PURE__ */ type("number"), lohnart: /* @__PURE__ */ type("number"), "+": "reject" }).array(), custom_lodas: /* @__PURE__ */ type({ amount: /* @__PURE__ */ type("number"), lohnart: /* @__PURE__ */ type("number"), bearbeitungsschluessel: /* @__PURE__ */ type("number"), "+": "reject" }).array(), "+": "reject" },
  PutCustomDatevEmployeesEmployeeIdCompensationsParameterEmployeeId: /* @__PURE__ */ type("string"),
  PutCustomDatevEmployeesEmployeeIdCompensationsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PutCustomDatevEmployeesEmployeeIdCompensationsRequestBody: { effective_date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), compensations: /* @__PURE__ */ type({ amount: /* @__PURE__ */ type("number"), currency: /* @__PURE__ */ type("'EUR'"), period: /* @__PURE__ */ type.enumerated("HOUR", "MONTH"), "lohnart?": /* @__PURE__ */ type("1 <= number.integer <= 9999"), "+": "reject" }).array(), "+": "reject" },
  GetCustomDatevCheckWritePermissionPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { ready: /* @__PURE__ */ type("boolean"), "error?": /* @__PURE__ */ type("string"), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  GetCustomDatevDataPushesPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { data_pushes: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type.enumerated("GENERAL", "PAYROLL"), created_at: /* @__PURE__ */ type("string.date"), upload_jobs: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), file_name: /* @__PURE__ */ type("string"), state: /* @__PURE__ */ type.enumerated("FAILED", "UPLOADED", "IMPORTED", "CORRUPTED", "DELETED", "AUTO_DELETED"), file: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  PostCustomDatevPushDataGeneralPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { files: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string"), content: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostCustomDatevPushDataGeneralRequestBody: { "[string]": /* @__PURE__ */ type("unknown") },
  PostCustomDatevPushDataPayrollPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { files: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string"), content: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostCustomDatevPushDataPayrollRequestBody: { payroll_month: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "+": "reject" },
  PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsParameterEmployeeId: /* @__PURE__ */ type("string"),
  PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsPositiveResponse: { status: /* @__PURE__ */ type("'success'"), data: { "[string]": /* @__PURE__ */ type("unknown") }, warnings: /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string"), "+": "reject" }).array(), "+": "reject" },
  PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsRequestBody: { supplement_code: /* @__PURE__ */ type("string"), effective_date: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?)?Z?$").test(s)), "element_amount?": /* @__PURE__ */ type("number"), "element_string?": /* @__PURE__ */ type("string"), "+": "reject" },
  DataChangedWebhookPayload: { id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'data-changed'"), data: { integration_id: /* @__PURE__ */ type("string"), integration_tool: /* @__PURE__ */ type("string"), integration_category: /* @__PURE__ */ type.enumerated("HRIS", "ATS", "ASSESSMENT", "LMS"), changed_models: /* @__PURE__ */ type({ name: /* @__PURE__ */ type.enumerated("hris_legal_entities", "hris_locations", "hris_employees", "hris_absence_types", "hris_absences", "hris_employments", "hris_teams", "hris_time_off_balances", "hris_timesheets", "hris_employee_document_categories", "hris_performance_reviews", "hris_performance_review_cycles", "hris_staffing_entities", "ats_users", "ats_jobs", "ats_job_postings", "ats_candidates", "ats_application_stages", "ats_applications", "ats_screening_questions", "ats_tags", "ats_interviews", "ats_offers", "ats_rejection_reasons", "ats_roles", "lms_users", "lms_course_providers", "lms_skills", "lms_courses", "lms_course_revisions", "lms_course_progressions", "hris_join_employees_teams", "hris_join_staffing_entities_locations", "hris_join_staffing_entities_legal_entities", "hris_join_staffing_entities_groups", "ats_join_candidates_tags", "ats_join_jobs_application_stages", "ats_join_jobs_screening_questions", "ats_join_user_job_role_assignments", "ats_join_jobs_users", "ats_join_users_roles", "ats_join_interviews_users", "lms_join_revisions_skills"), "+": "reject" }).array(), "+": "reject" }, "+": "reject" },
  ConnectionFlowFailedWebhookPayload: { id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'connection-flow-failed'"), data: { integration_tool: /* @__PURE__ */ type("string"), integration_category: /* @__PURE__ */ type.enumerated("HRIS", "ATS", "ASSESSMENT", "LMS"), end_user: { organization_name: /* @__PURE__ */ type("string"), creator_email: /* @__PURE__ */ type("string.email").or(/* @__PURE__ */ type("null")), origin_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, log_url: /* @__PURE__ */ type("string.url"), "+": "reject" }, "+": "reject" },
  IntegrationCreatedWebhookPayload: { id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'integration-created'"), data: { id: /* @__PURE__ */ type("string"), tool: /* @__PURE__ */ type("string"), category: /* @__PURE__ */ type.enumerated("HRIS", "ATS", "ASSESSMENT", "LMS"), end_user: { organization_name: /* @__PURE__ */ type("string"), creator_email: /* @__PURE__ */ type("string.email").or(/* @__PURE__ */ type("null")), origin_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, "+": "reject" }, "+": "reject" },
  IntegrationDeletedWebhookPayload: { id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'integration-deleted'"), data: { id: /* @__PURE__ */ type("string"), tool: /* @__PURE__ */ type("string"), category: /* @__PURE__ */ type.enumerated("HRIS", "ATS", "ASSESSMENT", "LMS"), end_user: { organization_name: /* @__PURE__ */ type("string"), creator_email: /* @__PURE__ */ type("string.email").or(/* @__PURE__ */ type("null")), origin_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, deleted_at: /* @__PURE__ */ type("string.date"), "+": "reject" }, "+": "reject" },
  AssessmentOrderReceivedWebhookPayload: { id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'assessment:order-received'"), data: { id: /* @__PURE__ */ type("string"), package_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type.enumerated("OPEN", "COMPLETED", "CANCELLED", "REJECTED"), integration_id: /* @__PURE__ */ type("string"), candidate: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email: /* @__PURE__ */ type("string.email"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), phone: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, application: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, job: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_code: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), location: /* @__PURE__ */ type({ "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), hiring_team: /* @__PURE__ */ type({ remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), hiring_team_roles: /* @__PURE__ */ type.enumerated("RECRUITER", "HIRING_MANAGER").array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" }, "+": "reject" },
  InlineAssessmentOrderReceivedWebhookPayload: { id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'inline-assessment:order-received'"), data: { id: /* @__PURE__ */ type("string"), package_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type.enumerated("OPEN", "COMPLETED", "CANCELLED", "REJECTED"), integration_id: /* @__PURE__ */ type("string"), candidate: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email: /* @__PURE__ */ type("string.email"), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), phone: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, application: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, job: { remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), job_code: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), description: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), location: /* @__PURE__ */ type({ "street_1?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "street_2?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "city?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "state?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "zip_code?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "country?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "raw?": /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }).or(/* @__PURE__ */ type("null")), hiring_team: /* @__PURE__ */ type({ remote_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), email: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), first_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), last_name: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), hiring_team_roles: /* @__PURE__ */ type.enumerated("RECRUITER", "HIRING_MANAGER").array(), "+": "reject" }).array(), "+": "reject" }, "+": "reject" }, "+": "reject" },
  IntegrationStateChangedWebhookPayload: { id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'integration-state-changed'"), data: { integration_tool: /* @__PURE__ */ type("string"), integration_id: /* @__PURE__ */ type("string"), integration_category: /* @__PURE__ */ type.enumerated("HRIS", "ATS", "ASSESSMENT", "LMS"), end_user: { organization_name: /* @__PURE__ */ type("string"), creator_email: /* @__PURE__ */ type("string.email").or(/* @__PURE__ */ type("null")), origin_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, qa_status: /* @__PURE__ */ type.enumerated("PENDING", "FAILED", "PASSED"), setup_status: /* @__PURE__ */ type.enumerated("INCOMPLETE", "FINAL_SYNC_PENDING", "COMPLETED"), state: /* @__PURE__ */ type.enumerated("ACTIVE", "INVALID", "INACTIVE"), updated_at: /* @__PURE__ */ type("string.date"), "+": "reject" }, "+": "reject" },
  AiApplyApplicationStatusUpdatedWebhookPayload: { id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'ai-apply-application-status-updated'"), data: { id: /* @__PURE__ */ type("string"), job_posting_id: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type.enumerated("SUBMITTED", "DUPLICATE", "PENDING", "FAILED"), created_at: /* @__PURE__ */ type("string.date"), updated_at: /* @__PURE__ */ type("string.date"), "+": "reject" }, "+": "reject" },
  AiApplyJobPostingStatusUpdatedWebhookPayload: { id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'ai-apply-job-posting-status-updated'"), data: { id: /* @__PURE__ */ type("string"), career_site: { id: /* @__PURE__ */ type("string"), label: /* @__PURE__ */ type("string"), "+": "reject" }, url: /* @__PURE__ */ type("string"), job_code: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), created_at: /* @__PURE__ */ type("string.date"), updated_at: /* @__PURE__ */ type("string.date"), archived_at: /* @__PURE__ */ type("string.date").or(/* @__PURE__ */ type("null")), archived_reason: /* @__PURE__ */ type.enumerated("JOB_POSTING_TAKEN_OFFLINE", "MANUAL_ARCHIVE", "REMOVED_FROM_JOB_FEED").or(/* @__PURE__ */ type("null")), availability: /* @__PURE__ */ type.enumerated("APPLYABLE", "PENDING", "ARCHIVED", "UNAVAILABLE"), "+": "reject" }, "+": "reject" },
  SyncFinishedWebhookPayload: { id: /* @__PURE__ */ type("string"), type: /* @__PURE__ */ type("'sync-finished'"), data: { sync_id: /* @__PURE__ */ type("string"), sync_state: /* @__PURE__ */ type("string"), sync_started_at: /* @__PURE__ */ type("string.date"), sync_ended_at: /* @__PURE__ */ type("string.date"), sync_duration_seconds: /* @__PURE__ */ type("number.integer >= 0"), integration_id: /* @__PURE__ */ type("string"), integration_tool: /* @__PURE__ */ type("string"), integration_category: /* @__PURE__ */ type.enumerated("HRIS", "ATS", "ASSESSMENT", "LMS"), end_user: { organization_name: /* @__PURE__ */ type("string"), creator_email: /* @__PURE__ */ type("string.email").or(/* @__PURE__ */ type("null")), origin_id: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), "+": "reject" }, log_url: /* @__PURE__ */ type("string.url"), "+": "reject" }, "+": "reject" },
  BulkImportJobPostingLocation: { country: /* @__PURE__ */ type("string"), "postal_code?": /* @__PURE__ */ type("string"), "+": "reject" },
  BulkImportJobPostingInput: { url: /* @__PURE__ */ type("string.url"), career_site_label: /* @__PURE__ */ type("string"), "job_code?": /* @__PURE__ */ type("string"), "location?": "BulkImportJobPostingLocation | null", "+": "reject" },
  BulkImportResponse: { status: /* @__PURE__ */ type("'success'"), data: { created: /* @__PURE__ */ type("number.integer"), processed: /* @__PURE__ */ type("number.integer"), archived: /* @__PURE__ */ type("number.integer"), "+": "reject" }, "+": "reject" },
})))();

export const GetCheckApiKeyPositiveResponse = /* @__PURE__ */ (() => __schemas.GetCheckApiKeyPositiveResponse)();
export type GetCheckApiKeyPositiveResponse = typeof GetCheckApiKeyPositiveResponse.infer;

export const PostForceSyncPositiveResponse = /* @__PURE__ */ (() => __schemas.PostForceSyncPositiveResponse)();
export type PostForceSyncPositiveResponse = typeof PostForceSyncPositiveResponse.infer;

export const PostForceSyncRequestBody = /* @__PURE__ */ (() => __schemas.PostForceSyncRequestBody)();
export type PostForceSyncRequestBody = typeof PostForceSyncRequestBody.infer;

export const PostPassthroughToolApiParameterTool = /* @__PURE__ */ (() => __schemas.PostPassthroughToolApiParameterTool)();
export type PostPassthroughToolApiParameterTool = typeof PostPassthroughToolApiParameterTool.infer;

export const PostPassthroughToolApiParameterApi = /* @__PURE__ */ (() => __schemas.PostPassthroughToolApiParameterApi)();
export type PostPassthroughToolApiParameterApi = typeof PostPassthroughToolApiParameterApi.infer;

export const PostPassthroughToolApiPositiveResponse = /* @__PURE__ */ (() => __schemas.PostPassthroughToolApiPositiveResponse)();
export type PostPassthroughToolApiPositiveResponse = typeof PostPassthroughToolApiPositiveResponse.infer;

export const PostPassthroughToolApiRequestBody = /* @__PURE__ */ (() => __schemas.PostPassthroughToolApiRequestBody)();
export type PostPassthroughToolApiRequestBody = typeof PostPassthroughToolApiRequestBody.infer;

export const DeleteIntegrationsIntegrationIdParameterIntegrationId = /* @__PURE__ */ (() => __schemas.DeleteIntegrationsIntegrationIdParameterIntegrationId)();
export type DeleteIntegrationsIntegrationIdParameterIntegrationId = typeof DeleteIntegrationsIntegrationIdParameterIntegrationId.infer;

export const DeleteIntegrationsIntegrationIdPositiveResponse = /* @__PURE__ */ (() => __schemas.DeleteIntegrationsIntegrationIdPositiveResponse)();
export type DeleteIntegrationsIntegrationIdPositiveResponse = typeof DeleteIntegrationsIntegrationIdPositiveResponse.infer;

export const DeleteIntegrationsIntegrationIdRequestBody = /* @__PURE__ */ (() => __schemas.DeleteIntegrationsIntegrationIdRequestBody)();
export type DeleteIntegrationsIntegrationIdRequestBody = typeof DeleteIntegrationsIntegrationIdRequestBody.infer;

export const GetIntegrationsIntegrationIdParameterIntegrationId = /* @__PURE__ */ (() => __schemas.GetIntegrationsIntegrationIdParameterIntegrationId)();
export type GetIntegrationsIntegrationIdParameterIntegrationId = typeof GetIntegrationsIntegrationIdParameterIntegrationId.infer;

export const GetIntegrationsIntegrationIdPositiveResponse = /* @__PURE__ */ (() => __schemas.GetIntegrationsIntegrationIdPositiveResponse)();
export type GetIntegrationsIntegrationIdPositiveResponse = typeof GetIntegrationsIntegrationIdPositiveResponse.infer;

export const PutIntegrationsIntegrationIdEnabledParameterIntegrationId = /* @__PURE__ */ (() => __schemas.PutIntegrationsIntegrationIdEnabledParameterIntegrationId)();
export type PutIntegrationsIntegrationIdEnabledParameterIntegrationId = typeof PutIntegrationsIntegrationIdEnabledParameterIntegrationId.infer;

export const PutIntegrationsIntegrationIdEnabledPositiveResponse = /* @__PURE__ */ (() => __schemas.PutIntegrationsIntegrationIdEnabledPositiveResponse)();
export type PutIntegrationsIntegrationIdEnabledPositiveResponse = typeof PutIntegrationsIntegrationIdEnabledPositiveResponse.infer;

export const PutIntegrationsIntegrationIdEnabledRequestBody = /* @__PURE__ */ (() => __schemas.PutIntegrationsIntegrationIdEnabledRequestBody)();
export type PutIntegrationsIntegrationIdEnabledRequestBody = typeof PutIntegrationsIntegrationIdEnabledRequestBody.infer;

export const PostIntegrationsIntegrationIdRelinkParameterIntegrationId = /* @__PURE__ */ (() => __schemas.PostIntegrationsIntegrationIdRelinkParameterIntegrationId)();
export type PostIntegrationsIntegrationIdRelinkParameterIntegrationId = typeof PostIntegrationsIntegrationIdRelinkParameterIntegrationId.infer;

export const PostIntegrationsIntegrationIdRelinkPositiveResponse = /* @__PURE__ */ (() => __schemas.PostIntegrationsIntegrationIdRelinkPositiveResponse)();
export type PostIntegrationsIntegrationIdRelinkPositiveResponse = typeof PostIntegrationsIntegrationIdRelinkPositiveResponse.infer;

export const PostIntegrationsIntegrationIdRelinkRequestBody = /* @__PURE__ */ (() => __schemas.PostIntegrationsIntegrationIdRelinkRequestBody)();
export type PostIntegrationsIntegrationIdRelinkRequestBody = typeof PostIntegrationsIntegrationIdRelinkRequestBody.infer;

export const PostIntegrationsIntegrationIdSetupLinkParameterIntegrationId = /* @__PURE__ */ (() => __schemas.PostIntegrationsIntegrationIdSetupLinkParameterIntegrationId)();
export type PostIntegrationsIntegrationIdSetupLinkParameterIntegrationId = typeof PostIntegrationsIntegrationIdSetupLinkParameterIntegrationId.infer;

export const PostIntegrationsIntegrationIdSetupLinkPositiveResponse = /* @__PURE__ */ (() => __schemas.PostIntegrationsIntegrationIdSetupLinkPositiveResponse)();
export type PostIntegrationsIntegrationIdSetupLinkPositiveResponse = typeof PostIntegrationsIntegrationIdSetupLinkPositiveResponse.infer;

export const PostIntegrationsIntegrationIdSetupLinkRequestBody = /* @__PURE__ */ (() => __schemas.PostIntegrationsIntegrationIdSetupLinkRequestBody)();
export type PostIntegrationsIntegrationIdSetupLinkRequestBody = typeof PostIntegrationsIntegrationIdSetupLinkRequestBody.infer;

export const GetIntegrationsIntegrationIdIntegrationFieldsParameterIntegrationId = /* @__PURE__ */ (() => __schemas.GetIntegrationsIntegrationIdIntegrationFieldsParameterIntegrationId)();
export type GetIntegrationsIntegrationIdIntegrationFieldsParameterIntegrationId = typeof GetIntegrationsIntegrationIdIntegrationFieldsParameterIntegrationId.infer;

export const GetIntegrationsIntegrationIdIntegrationFieldsParameterCursor = /* @__PURE__ */ (() => __schemas.GetIntegrationsIntegrationIdIntegrationFieldsParameterCursor)();
export type GetIntegrationsIntegrationIdIntegrationFieldsParameterCursor = typeof GetIntegrationsIntegrationIdIntegrationFieldsParameterCursor.infer;

export const GetIntegrationsIntegrationIdIntegrationFieldsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetIntegrationsIntegrationIdIntegrationFieldsParameterPageSize)();
export type GetIntegrationsIntegrationIdIntegrationFieldsParameterPageSize = typeof GetIntegrationsIntegrationIdIntegrationFieldsParameterPageSize.infer;

export const GetIntegrationsIntegrationIdIntegrationFieldsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetIntegrationsIntegrationIdIntegrationFieldsPositiveResponse)();
export type GetIntegrationsIntegrationIdIntegrationFieldsPositiveResponse = typeof GetIntegrationsIntegrationIdIntegrationFieldsPositiveResponse.infer;

export const PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationId = /* @__PURE__ */ (() => __schemas.PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationId)();
export type PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationId = typeof PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationId.infer;

export const PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationFieldId = /* @__PURE__ */ (() => __schemas.PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationFieldId)();
export type PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationFieldId = typeof PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationFieldId.infer;

export const PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdPositiveResponse = /* @__PURE__ */ (() => __schemas.PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdPositiveResponse)();
export type PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdPositiveResponse = typeof PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdPositiveResponse.infer;

export const PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdRequestBody = /* @__PURE__ */ (() => __schemas.PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdRequestBody)();
export type PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdRequestBody = typeof PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdRequestBody.infer;

export const GetIntegrationsIntegrationIdCustomFieldsParameterIntegrationId = /* @__PURE__ */ (() => __schemas.GetIntegrationsIntegrationIdCustomFieldsParameterIntegrationId)();
export type GetIntegrationsIntegrationIdCustomFieldsParameterIntegrationId = typeof GetIntegrationsIntegrationIdCustomFieldsParameterIntegrationId.infer;

export const GetIntegrationsIntegrationIdCustomFieldsParameterCursor = /* @__PURE__ */ (() => __schemas.GetIntegrationsIntegrationIdCustomFieldsParameterCursor)();
export type GetIntegrationsIntegrationIdCustomFieldsParameterCursor = typeof GetIntegrationsIntegrationIdCustomFieldsParameterCursor.infer;

export const GetIntegrationsIntegrationIdCustomFieldsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetIntegrationsIntegrationIdCustomFieldsParameterPageSize)();
export type GetIntegrationsIntegrationIdCustomFieldsParameterPageSize = typeof GetIntegrationsIntegrationIdCustomFieldsParameterPageSize.infer;

export const GetIntegrationsIntegrationIdCustomFieldsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetIntegrationsIntegrationIdCustomFieldsPositiveResponse)();
export type GetIntegrationsIntegrationIdCustomFieldsPositiveResponse = typeof GetIntegrationsIntegrationIdCustomFieldsPositiveResponse.infer;

export const PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterIntegrationId = /* @__PURE__ */ (() => __schemas.PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterIntegrationId)();
export type PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterIntegrationId = typeof PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterIntegrationId.infer;

export const PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterCustomFieldId = /* @__PURE__ */ (() => __schemas.PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterCustomFieldId)();
export type PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterCustomFieldId = typeof PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterCustomFieldId.infer;

export const PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdPositiveResponse = /* @__PURE__ */ (() => __schemas.PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdPositiveResponse)();
export type PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdPositiveResponse = typeof PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdPositiveResponse.infer;

export const PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdRequestBody = /* @__PURE__ */ (() => __schemas.PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdRequestBody)();
export type PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdRequestBody = typeof PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdRequestBody.infer;

export const GetToolsCategoryParameterCategory = /* @__PURE__ */ (() => __schemas.GetToolsCategoryParameterCategory)();
export type GetToolsCategoryParameterCategory = typeof GetToolsCategoryParameterCategory.infer;

export const GetToolsCategoryPositiveResponse = /* @__PURE__ */ (() => __schemas.GetToolsCategoryPositiveResponse)();
export type GetToolsCategoryPositiveResponse = typeof GetToolsCategoryPositiveResponse.infer;

export const PostHrisProvisioningGroupsGroupIdDiffParameterGroupId = /* @__PURE__ */ (() => __schemas.PostHrisProvisioningGroupsGroupIdDiffParameterGroupId)();
export type PostHrisProvisioningGroupsGroupIdDiffParameterGroupId = typeof PostHrisProvisioningGroupsGroupIdDiffParameterGroupId.infer;

export const PostHrisProvisioningGroupsGroupIdDiffPositiveResponse = /* @__PURE__ */ (() => __schemas.PostHrisProvisioningGroupsGroupIdDiffPositiveResponse)();
export type PostHrisProvisioningGroupsGroupIdDiffPositiveResponse = typeof PostHrisProvisioningGroupsGroupIdDiffPositiveResponse.infer;

export const PostHrisProvisioningGroupsGroupIdDiffRequestBody = /* @__PURE__ */ (() => __schemas.PostHrisProvisioningGroupsGroupIdDiffRequestBody)();
export type PostHrisProvisioningGroupsGroupIdDiffRequestBody = typeof PostHrisProvisioningGroupsGroupIdDiffRequestBody.infer;

export const PostHrisProvisioningGroupsGroupIdSetupLinksParameterGroupId = /* @__PURE__ */ (() => __schemas.PostHrisProvisioningGroupsGroupIdSetupLinksParameterGroupId)();
export type PostHrisProvisioningGroupsGroupIdSetupLinksParameterGroupId = typeof PostHrisProvisioningGroupsGroupIdSetupLinksParameterGroupId.infer;

export const PostHrisProvisioningGroupsGroupIdSetupLinksPositiveResponse = /* @__PURE__ */ (() => __schemas.PostHrisProvisioningGroupsGroupIdSetupLinksPositiveResponse)();
export type PostHrisProvisioningGroupsGroupIdSetupLinksPositiveResponse = typeof PostHrisProvisioningGroupsGroupIdSetupLinksPositiveResponse.infer;

export const PostHrisProvisioningGroupsGroupIdSetupLinksRequestBody = /* @__PURE__ */ (() => __schemas.PostHrisProvisioningGroupsGroupIdSetupLinksRequestBody)();
export type PostHrisProvisioningGroupsGroupIdSetupLinksRequestBody = typeof PostHrisProvisioningGroupsGroupIdSetupLinksRequestBody.infer;

export const GetHrisEmployeesParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterCursor)();
export type GetHrisEmployeesParameterCursor = typeof GetHrisEmployeesParameterCursor.infer;

export const GetHrisEmployeesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterPageSize)();
export type GetHrisEmployeesParameterPageSize = typeof GetHrisEmployeesParameterPageSize.infer;

export const GetHrisEmployeesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterUpdatedAfter)();
export type GetHrisEmployeesParameterUpdatedAfter = typeof GetHrisEmployeesParameterUpdatedAfter.infer;

export const GetHrisEmployeesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterIncludeDeleted)();
export type GetHrisEmployeesParameterIncludeDeleted = typeof GetHrisEmployeesParameterIncludeDeleted.infer;

export const GetHrisEmployeesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterIgnoreUnsupportedFilters)();
export type GetHrisEmployeesParameterIgnoreUnsupportedFilters = typeof GetHrisEmployeesParameterIgnoreUnsupportedFilters.infer;

export const GetHrisEmployeesParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterIds)();
export type GetHrisEmployeesParameterIds = typeof GetHrisEmployeesParameterIds.infer;

export const GetHrisEmployeesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterRemoteIds)();
export type GetHrisEmployeesParameterRemoteIds = typeof GetHrisEmployeesParameterRemoteIds.infer;

export const GetHrisEmployeesParameterEmploymentStatus = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterEmploymentStatus)();
export type GetHrisEmployeesParameterEmploymentStatus = typeof GetHrisEmployeesParameterEmploymentStatus.infer;

export const GetHrisEmployeesParameterEmploymentStatuses = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterEmploymentStatuses)();
export type GetHrisEmployeesParameterEmploymentStatuses = typeof GetHrisEmployeesParameterEmploymentStatuses.infer;

export const GetHrisEmployeesParameterGroupIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterGroupIds)();
export type GetHrisEmployeesParameterGroupIds = typeof GetHrisEmployeesParameterGroupIds.infer;

export const GetHrisEmployeesParameterLegalEntityIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterLegalEntityIds)();
export type GetHrisEmployeesParameterLegalEntityIds = typeof GetHrisEmployeesParameterLegalEntityIds.infer;

export const GetHrisEmployeesParameterWorkLocationIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterWorkLocationIds)();
export type GetHrisEmployeesParameterWorkLocationIds = typeof GetHrisEmployeesParameterWorkLocationIds.infer;

export const GetHrisEmployeesParameterWorkEmails = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterWorkEmails)();
export type GetHrisEmployeesParameterWorkEmails = typeof GetHrisEmployeesParameterWorkEmails.infer;

export const GetHrisEmployeesParameterPersonalEmails = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterPersonalEmails)();
export type GetHrisEmployeesParameterPersonalEmails = typeof GetHrisEmployeesParameterPersonalEmails.infer;

export const GetHrisEmployeesParameterCustomFields = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesParameterCustomFields)();
export type GetHrisEmployeesParameterCustomFields = typeof GetHrisEmployeesParameterCustomFields.infer;

export const GetHrisEmployeesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesPositiveResponse)();
export type GetHrisEmployeesPositiveResponse = typeof GetHrisEmployeesPositiveResponse.infer;

export const PostHrisEmployeesPositiveResponse = /* @__PURE__ */ (() => __schemas.PostHrisEmployeesPositiveResponse)();
export type PostHrisEmployeesPositiveResponse = typeof PostHrisEmployeesPositiveResponse.infer;

export const PostHrisEmployeesRequestBody = /* @__PURE__ */ (() => __schemas.PostHrisEmployeesRequestBody)();
export type PostHrisEmployeesRequestBody = typeof PostHrisEmployeesRequestBody.infer;

export const Schema1 = /* @__PURE__ */ (() => __schemas.Schema1)();
export type Schema1 = typeof Schema1.infer;

export const Schema2 = /* @__PURE__ */ (() => __schemas.Schema2)();
export type Schema2 = typeof Schema2.infer;

export const GetHrisEmployeesFormPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisEmployeesFormPositiveResponse)();
export type GetHrisEmployeesFormPositiveResponse = typeof GetHrisEmployeesFormPositiveResponse.infer;

export const PostHrisEmployeesFormPositiveResponse = /* @__PURE__ */ (() => __schemas.PostHrisEmployeesFormPositiveResponse)();
export type PostHrisEmployeesFormPositiveResponse = typeof PostHrisEmployeesFormPositiveResponse.infer;

export const Schema6 = /* @__PURE__ */ (() => __schemas.Schema6)();
export type Schema6 = typeof Schema6.infer;

export const Schema4 = /* @__PURE__ */ (() => __schemas.Schema4)();
export type Schema4 = typeof Schema4.infer;

export const Schema5 = /* @__PURE__ */ (() => __schemas.Schema5)();
export type Schema5 = typeof Schema5.infer;

export const Schema3 = /* @__PURE__ */ (() => __schemas.Schema3)();
export type Schema3 = typeof Schema3.infer;

export const PostHrisEmployeesFormRequestBody = /* @__PURE__ */ (() => __schemas.PostHrisEmployeesFormRequestBody)();
export type PostHrisEmployeesFormRequestBody = typeof PostHrisEmployeesFormRequestBody.infer;

export const PatchHrisEmployeesEmployeeIdParameterEmployeeId = /* @__PURE__ */ (() => __schemas.PatchHrisEmployeesEmployeeIdParameterEmployeeId)();
export type PatchHrisEmployeesEmployeeIdParameterEmployeeId = typeof PatchHrisEmployeesEmployeeIdParameterEmployeeId.infer;

export const PatchHrisEmployeesEmployeeIdPositiveResponse = /* @__PURE__ */ (() => __schemas.PatchHrisEmployeesEmployeeIdPositiveResponse)();
export type PatchHrisEmployeesEmployeeIdPositiveResponse = typeof PatchHrisEmployeesEmployeeIdPositiveResponse.infer;

export const PatchHrisEmployeesEmployeeIdRequestBody = /* @__PURE__ */ (() => __schemas.PatchHrisEmployeesEmployeeIdRequestBody)();
export type PatchHrisEmployeesEmployeeIdRequestBody = typeof PatchHrisEmployeesEmployeeIdRequestBody.infer;

export const PostHrisEmployeesEmployeeIdDocumentsParameterEmployeeId = /* @__PURE__ */ (() => __schemas.PostHrisEmployeesEmployeeIdDocumentsParameterEmployeeId)();
export type PostHrisEmployeesEmployeeIdDocumentsParameterEmployeeId = typeof PostHrisEmployeesEmployeeIdDocumentsParameterEmployeeId.infer;

export const PostHrisEmployeesEmployeeIdDocumentsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostHrisEmployeesEmployeeIdDocumentsPositiveResponse)();
export type PostHrisEmployeesEmployeeIdDocumentsPositiveResponse = typeof PostHrisEmployeesEmployeeIdDocumentsPositiveResponse.infer;

export const PostHrisEmployeesEmployeeIdDocumentsRequestBody = /* @__PURE__ */ (() => __schemas.PostHrisEmployeesEmployeeIdDocumentsRequestBody)();
export type PostHrisEmployeesEmployeeIdDocumentsRequestBody = typeof PostHrisEmployeesEmployeeIdDocumentsRequestBody.infer;

export const GetHrisEmployeeDocumentCategoriesParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeDocumentCategoriesParameterCursor)();
export type GetHrisEmployeeDocumentCategoriesParameterCursor = typeof GetHrisEmployeeDocumentCategoriesParameterCursor.infer;

export const GetHrisEmployeeDocumentCategoriesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeDocumentCategoriesParameterPageSize)();
export type GetHrisEmployeeDocumentCategoriesParameterPageSize = typeof GetHrisEmployeeDocumentCategoriesParameterPageSize.infer;

export const GetHrisEmployeeDocumentCategoriesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeDocumentCategoriesParameterUpdatedAfter)();
export type GetHrisEmployeeDocumentCategoriesParameterUpdatedAfter = typeof GetHrisEmployeeDocumentCategoriesParameterUpdatedAfter.infer;

export const GetHrisEmployeeDocumentCategoriesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeDocumentCategoriesParameterIncludeDeleted)();
export type GetHrisEmployeeDocumentCategoriesParameterIncludeDeleted = typeof GetHrisEmployeeDocumentCategoriesParameterIncludeDeleted.infer;

export const GetHrisEmployeeDocumentCategoriesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeDocumentCategoriesParameterIgnoreUnsupportedFilters)();
export type GetHrisEmployeeDocumentCategoriesParameterIgnoreUnsupportedFilters = typeof GetHrisEmployeeDocumentCategoriesParameterIgnoreUnsupportedFilters.infer;

export const GetHrisEmployeeDocumentCategoriesParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeDocumentCategoriesParameterIds)();
export type GetHrisEmployeeDocumentCategoriesParameterIds = typeof GetHrisEmployeeDocumentCategoriesParameterIds.infer;

export const GetHrisEmployeeDocumentCategoriesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeDocumentCategoriesParameterRemoteIds)();
export type GetHrisEmployeeDocumentCategoriesParameterRemoteIds = typeof GetHrisEmployeeDocumentCategoriesParameterRemoteIds.infer;

export const GetHrisEmployeeDocumentCategoriesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeDocumentCategoriesPositiveResponse)();
export type GetHrisEmployeeDocumentCategoriesPositiveResponse = typeof GetHrisEmployeeDocumentCategoriesPositiveResponse.infer;

export const GetHrisTeamsParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisTeamsParameterCursor)();
export type GetHrisTeamsParameterCursor = typeof GetHrisTeamsParameterCursor.infer;

export const GetHrisTeamsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisTeamsParameterPageSize)();
export type GetHrisTeamsParameterPageSize = typeof GetHrisTeamsParameterPageSize.infer;

export const GetHrisTeamsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisTeamsParameterUpdatedAfter)();
export type GetHrisTeamsParameterUpdatedAfter = typeof GetHrisTeamsParameterUpdatedAfter.infer;

export const GetHrisTeamsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisTeamsParameterIncludeDeleted)();
export type GetHrisTeamsParameterIncludeDeleted = typeof GetHrisTeamsParameterIncludeDeleted.infer;

export const GetHrisTeamsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisTeamsParameterIgnoreUnsupportedFilters)();
export type GetHrisTeamsParameterIgnoreUnsupportedFilters = typeof GetHrisTeamsParameterIgnoreUnsupportedFilters.infer;

export const GetHrisTeamsParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisTeamsParameterIds)();
export type GetHrisTeamsParameterIds = typeof GetHrisTeamsParameterIds.infer;

export const GetHrisTeamsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisTeamsParameterRemoteIds)();
export type GetHrisTeamsParameterRemoteIds = typeof GetHrisTeamsParameterRemoteIds.infer;

export const GetHrisTeamsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisTeamsPositiveResponse)();
export type GetHrisTeamsPositiveResponse = typeof GetHrisTeamsPositiveResponse.infer;

export const GetHrisGroupsParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisGroupsParameterCursor)();
export type GetHrisGroupsParameterCursor = typeof GetHrisGroupsParameterCursor.infer;

export const GetHrisGroupsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisGroupsParameterPageSize)();
export type GetHrisGroupsParameterPageSize = typeof GetHrisGroupsParameterPageSize.infer;

export const GetHrisGroupsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisGroupsParameterUpdatedAfter)();
export type GetHrisGroupsParameterUpdatedAfter = typeof GetHrisGroupsParameterUpdatedAfter.infer;

export const GetHrisGroupsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisGroupsParameterIncludeDeleted)();
export type GetHrisGroupsParameterIncludeDeleted = typeof GetHrisGroupsParameterIncludeDeleted.infer;

export const GetHrisGroupsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisGroupsParameterIgnoreUnsupportedFilters)();
export type GetHrisGroupsParameterIgnoreUnsupportedFilters = typeof GetHrisGroupsParameterIgnoreUnsupportedFilters.infer;

export const GetHrisGroupsParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisGroupsParameterIds)();
export type GetHrisGroupsParameterIds = typeof GetHrisGroupsParameterIds.infer;

export const GetHrisGroupsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisGroupsParameterRemoteIds)();
export type GetHrisGroupsParameterRemoteIds = typeof GetHrisGroupsParameterRemoteIds.infer;

export const GetHrisGroupsParameterTypes = /* @__PURE__ */ (() => __schemas.GetHrisGroupsParameterTypes)();
export type GetHrisGroupsParameterTypes = typeof GetHrisGroupsParameterTypes.infer;

export const GetHrisGroupsParameterNameContains = /* @__PURE__ */ (() => __schemas.GetHrisGroupsParameterNameContains)();
export type GetHrisGroupsParameterNameContains = typeof GetHrisGroupsParameterNameContains.infer;

export const GetHrisGroupsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisGroupsPositiveResponse)();
export type GetHrisGroupsPositiveResponse = typeof GetHrisGroupsPositiveResponse.infer;

export const GetHrisEmploymentsParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisEmploymentsParameterCursor)();
export type GetHrisEmploymentsParameterCursor = typeof GetHrisEmploymentsParameterCursor.infer;

export const GetHrisEmploymentsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisEmploymentsParameterPageSize)();
export type GetHrisEmploymentsParameterPageSize = typeof GetHrisEmploymentsParameterPageSize.infer;

export const GetHrisEmploymentsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisEmploymentsParameterUpdatedAfter)();
export type GetHrisEmploymentsParameterUpdatedAfter = typeof GetHrisEmploymentsParameterUpdatedAfter.infer;

export const GetHrisEmploymentsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisEmploymentsParameterIncludeDeleted)();
export type GetHrisEmploymentsParameterIncludeDeleted = typeof GetHrisEmploymentsParameterIncludeDeleted.infer;

export const GetHrisEmploymentsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisEmploymentsParameterIgnoreUnsupportedFilters)();
export type GetHrisEmploymentsParameterIgnoreUnsupportedFilters = typeof GetHrisEmploymentsParameterIgnoreUnsupportedFilters.infer;

export const GetHrisEmploymentsParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisEmploymentsParameterIds)();
export type GetHrisEmploymentsParameterIds = typeof GetHrisEmploymentsParameterIds.infer;

export const GetHrisEmploymentsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisEmploymentsParameterRemoteIds)();
export type GetHrisEmploymentsParameterRemoteIds = typeof GetHrisEmploymentsParameterRemoteIds.infer;

export const GetHrisEmploymentsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisEmploymentsPositiveResponse)();
export type GetHrisEmploymentsPositiveResponse = typeof GetHrisEmploymentsPositiveResponse.infer;

export const GetHrisLocationsParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisLocationsParameterCursor)();
export type GetHrisLocationsParameterCursor = typeof GetHrisLocationsParameterCursor.infer;

export const GetHrisLocationsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisLocationsParameterPageSize)();
export type GetHrisLocationsParameterPageSize = typeof GetHrisLocationsParameterPageSize.infer;

export const GetHrisLocationsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisLocationsParameterUpdatedAfter)();
export type GetHrisLocationsParameterUpdatedAfter = typeof GetHrisLocationsParameterUpdatedAfter.infer;

export const GetHrisLocationsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisLocationsParameterIncludeDeleted)();
export type GetHrisLocationsParameterIncludeDeleted = typeof GetHrisLocationsParameterIncludeDeleted.infer;

export const GetHrisLocationsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisLocationsParameterIgnoreUnsupportedFilters)();
export type GetHrisLocationsParameterIgnoreUnsupportedFilters = typeof GetHrisLocationsParameterIgnoreUnsupportedFilters.infer;

export const GetHrisLocationsParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisLocationsParameterIds)();
export type GetHrisLocationsParameterIds = typeof GetHrisLocationsParameterIds.infer;

export const GetHrisLocationsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisLocationsParameterRemoteIds)();
export type GetHrisLocationsParameterRemoteIds = typeof GetHrisLocationsParameterRemoteIds.infer;

export const GetHrisLocationsParameterNameContains = /* @__PURE__ */ (() => __schemas.GetHrisLocationsParameterNameContains)();
export type GetHrisLocationsParameterNameContains = typeof GetHrisLocationsParameterNameContains.infer;

export const GetHrisLocationsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisLocationsPositiveResponse)();
export type GetHrisLocationsPositiveResponse = typeof GetHrisLocationsPositiveResponse.infer;

export const GetHrisAbsenceTypesParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisAbsenceTypesParameterCursor)();
export type GetHrisAbsenceTypesParameterCursor = typeof GetHrisAbsenceTypesParameterCursor.infer;

export const GetHrisAbsenceTypesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisAbsenceTypesParameterPageSize)();
export type GetHrisAbsenceTypesParameterPageSize = typeof GetHrisAbsenceTypesParameterPageSize.infer;

export const GetHrisAbsenceTypesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisAbsenceTypesParameterUpdatedAfter)();
export type GetHrisAbsenceTypesParameterUpdatedAfter = typeof GetHrisAbsenceTypesParameterUpdatedAfter.infer;

export const GetHrisAbsenceTypesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisAbsenceTypesParameterIncludeDeleted)();
export type GetHrisAbsenceTypesParameterIncludeDeleted = typeof GetHrisAbsenceTypesParameterIncludeDeleted.infer;

export const GetHrisAbsenceTypesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisAbsenceTypesParameterIgnoreUnsupportedFilters)();
export type GetHrisAbsenceTypesParameterIgnoreUnsupportedFilters = typeof GetHrisAbsenceTypesParameterIgnoreUnsupportedFilters.infer;

export const GetHrisAbsenceTypesParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisAbsenceTypesParameterIds)();
export type GetHrisAbsenceTypesParameterIds = typeof GetHrisAbsenceTypesParameterIds.infer;

export const GetHrisAbsenceTypesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisAbsenceTypesParameterRemoteIds)();
export type GetHrisAbsenceTypesParameterRemoteIds = typeof GetHrisAbsenceTypesParameterRemoteIds.infer;

export const GetHrisAbsenceTypesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisAbsenceTypesPositiveResponse)();
export type GetHrisAbsenceTypesPositiveResponse = typeof GetHrisAbsenceTypesPositiveResponse.infer;

export const GetHrisTimeOffBalancesParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisTimeOffBalancesParameterCursor)();
export type GetHrisTimeOffBalancesParameterCursor = typeof GetHrisTimeOffBalancesParameterCursor.infer;

export const GetHrisTimeOffBalancesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisTimeOffBalancesParameterPageSize)();
export type GetHrisTimeOffBalancesParameterPageSize = typeof GetHrisTimeOffBalancesParameterPageSize.infer;

export const GetHrisTimeOffBalancesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisTimeOffBalancesParameterUpdatedAfter)();
export type GetHrisTimeOffBalancesParameterUpdatedAfter = typeof GetHrisTimeOffBalancesParameterUpdatedAfter.infer;

export const GetHrisTimeOffBalancesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisTimeOffBalancesParameterIncludeDeleted)();
export type GetHrisTimeOffBalancesParameterIncludeDeleted = typeof GetHrisTimeOffBalancesParameterIncludeDeleted.infer;

export const GetHrisTimeOffBalancesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisTimeOffBalancesParameterIgnoreUnsupportedFilters)();
export type GetHrisTimeOffBalancesParameterIgnoreUnsupportedFilters = typeof GetHrisTimeOffBalancesParameterIgnoreUnsupportedFilters.infer;

export const GetHrisTimeOffBalancesParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisTimeOffBalancesParameterIds)();
export type GetHrisTimeOffBalancesParameterIds = typeof GetHrisTimeOffBalancesParameterIds.infer;

export const GetHrisTimeOffBalancesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisTimeOffBalancesParameterRemoteIds)();
export type GetHrisTimeOffBalancesParameterRemoteIds = typeof GetHrisTimeOffBalancesParameterRemoteIds.infer;

export const GetHrisTimeOffBalancesParameterEmployeeId = /* @__PURE__ */ (() => __schemas.GetHrisTimeOffBalancesParameterEmployeeId)();
export type GetHrisTimeOffBalancesParameterEmployeeId = typeof GetHrisTimeOffBalancesParameterEmployeeId.infer;

export const GetHrisTimeOffBalancesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisTimeOffBalancesPositiveResponse)();
export type GetHrisTimeOffBalancesPositiveResponse = typeof GetHrisTimeOffBalancesPositiveResponse.infer;

export const GetHrisAbsencesParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterCursor)();
export type GetHrisAbsencesParameterCursor = typeof GetHrisAbsencesParameterCursor.infer;

export const GetHrisAbsencesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterPageSize)();
export type GetHrisAbsencesParameterPageSize = typeof GetHrisAbsencesParameterPageSize.infer;

export const GetHrisAbsencesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterUpdatedAfter)();
export type GetHrisAbsencesParameterUpdatedAfter = typeof GetHrisAbsencesParameterUpdatedAfter.infer;

export const GetHrisAbsencesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterIncludeDeleted)();
export type GetHrisAbsencesParameterIncludeDeleted = typeof GetHrisAbsencesParameterIncludeDeleted.infer;

export const GetHrisAbsencesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterIgnoreUnsupportedFilters)();
export type GetHrisAbsencesParameterIgnoreUnsupportedFilters = typeof GetHrisAbsencesParameterIgnoreUnsupportedFilters.infer;

export const GetHrisAbsencesParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterIds)();
export type GetHrisAbsencesParameterIds = typeof GetHrisAbsencesParameterIds.infer;

export const GetHrisAbsencesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterRemoteIds)();
export type GetHrisAbsencesParameterRemoteIds = typeof GetHrisAbsencesParameterRemoteIds.infer;

export const GetHrisAbsencesParameterDateFrom = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterDateFrom)();
export type GetHrisAbsencesParameterDateFrom = typeof GetHrisAbsencesParameterDateFrom.infer;

export const GetHrisAbsencesParameterDateUntil = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterDateUntil)();
export type GetHrisAbsencesParameterDateUntil = typeof GetHrisAbsencesParameterDateUntil.infer;

export const GetHrisAbsencesParameterTypeIds = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterTypeIds)();
export type GetHrisAbsencesParameterTypeIds = typeof GetHrisAbsencesParameterTypeIds.infer;

export const GetHrisAbsencesParameterEmployeeId = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterEmployeeId)();
export type GetHrisAbsencesParameterEmployeeId = typeof GetHrisAbsencesParameterEmployeeId.infer;

export const GetHrisAbsencesParameterTimeFrom = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterTimeFrom)();
export type GetHrisAbsencesParameterTimeFrom = typeof GetHrisAbsencesParameterTimeFrom.infer;

export const GetHrisAbsencesParameterTimeUntil = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesParameterTimeUntil)();
export type GetHrisAbsencesParameterTimeUntil = typeof GetHrisAbsencesParameterTimeUntil.infer;

export const GetHrisAbsencesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisAbsencesPositiveResponse)();
export type GetHrisAbsencesPositiveResponse = typeof GetHrisAbsencesPositiveResponse.infer;

export const PostHrisAbsencesPositiveResponse = /* @__PURE__ */ (() => __schemas.PostHrisAbsencesPositiveResponse)();
export type PostHrisAbsencesPositiveResponse = typeof PostHrisAbsencesPositiveResponse.infer;

export const PostHrisAbsencesRequestBody = /* @__PURE__ */ (() => __schemas.PostHrisAbsencesRequestBody)();
export type PostHrisAbsencesRequestBody = typeof PostHrisAbsencesRequestBody.infer;

export const DeleteHrisAbsencesAbsenceIdParameterAbsenceId = /* @__PURE__ */ (() => __schemas.DeleteHrisAbsencesAbsenceIdParameterAbsenceId)();
export type DeleteHrisAbsencesAbsenceIdParameterAbsenceId = typeof DeleteHrisAbsencesAbsenceIdParameterAbsenceId.infer;

export const DeleteHrisAbsencesAbsenceIdPositiveResponse = /* @__PURE__ */ (() => __schemas.DeleteHrisAbsencesAbsenceIdPositiveResponse)();
export type DeleteHrisAbsencesAbsenceIdPositiveResponse = typeof DeleteHrisAbsencesAbsenceIdPositiveResponse.infer;

export const DeleteHrisAbsencesAbsenceIdRequestBody = /* @__PURE__ */ (() => __schemas.DeleteHrisAbsencesAbsenceIdRequestBody)();
export type DeleteHrisAbsencesAbsenceIdRequestBody = typeof DeleteHrisAbsencesAbsenceIdRequestBody.infer;

export const GetHrisLegalEntitiesParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisLegalEntitiesParameterCursor)();
export type GetHrisLegalEntitiesParameterCursor = typeof GetHrisLegalEntitiesParameterCursor.infer;

export const GetHrisLegalEntitiesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisLegalEntitiesParameterPageSize)();
export type GetHrisLegalEntitiesParameterPageSize = typeof GetHrisLegalEntitiesParameterPageSize.infer;

export const GetHrisLegalEntitiesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisLegalEntitiesParameterUpdatedAfter)();
export type GetHrisLegalEntitiesParameterUpdatedAfter = typeof GetHrisLegalEntitiesParameterUpdatedAfter.infer;

export const GetHrisLegalEntitiesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisLegalEntitiesParameterIncludeDeleted)();
export type GetHrisLegalEntitiesParameterIncludeDeleted = typeof GetHrisLegalEntitiesParameterIncludeDeleted.infer;

export const GetHrisLegalEntitiesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisLegalEntitiesParameterIgnoreUnsupportedFilters)();
export type GetHrisLegalEntitiesParameterIgnoreUnsupportedFilters = typeof GetHrisLegalEntitiesParameterIgnoreUnsupportedFilters.infer;

export const GetHrisLegalEntitiesParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisLegalEntitiesParameterIds)();
export type GetHrisLegalEntitiesParameterIds = typeof GetHrisLegalEntitiesParameterIds.infer;

export const GetHrisLegalEntitiesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisLegalEntitiesParameterRemoteIds)();
export type GetHrisLegalEntitiesParameterRemoteIds = typeof GetHrisLegalEntitiesParameterRemoteIds.infer;

export const GetHrisLegalEntitiesParameterNameContains = /* @__PURE__ */ (() => __schemas.GetHrisLegalEntitiesParameterNameContains)();
export type GetHrisLegalEntitiesParameterNameContains = typeof GetHrisLegalEntitiesParameterNameContains.infer;

export const GetHrisLegalEntitiesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisLegalEntitiesPositiveResponse)();
export type GetHrisLegalEntitiesPositiveResponse = typeof GetHrisLegalEntitiesPositiveResponse.infer;

export const GetHrisTimesheetsParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterCursor)();
export type GetHrisTimesheetsParameterCursor = typeof GetHrisTimesheetsParameterCursor.infer;

export const GetHrisTimesheetsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterPageSize)();
export type GetHrisTimesheetsParameterPageSize = typeof GetHrisTimesheetsParameterPageSize.infer;

export const GetHrisTimesheetsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterUpdatedAfter)();
export type GetHrisTimesheetsParameterUpdatedAfter = typeof GetHrisTimesheetsParameterUpdatedAfter.infer;

export const GetHrisTimesheetsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterIncludeDeleted)();
export type GetHrisTimesheetsParameterIncludeDeleted = typeof GetHrisTimesheetsParameterIncludeDeleted.infer;

export const GetHrisTimesheetsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterIgnoreUnsupportedFilters)();
export type GetHrisTimesheetsParameterIgnoreUnsupportedFilters = typeof GetHrisTimesheetsParameterIgnoreUnsupportedFilters.infer;

export const GetHrisTimesheetsParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterIds)();
export type GetHrisTimesheetsParameterIds = typeof GetHrisTimesheetsParameterIds.infer;

export const GetHrisTimesheetsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterRemoteIds)();
export type GetHrisTimesheetsParameterRemoteIds = typeof GetHrisTimesheetsParameterRemoteIds.infer;

export const GetHrisTimesheetsParameterEmployeeId = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterEmployeeId)();
export type GetHrisTimesheetsParameterEmployeeId = typeof GetHrisTimesheetsParameterEmployeeId.infer;

export const GetHrisTimesheetsParameterStartedBefore = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterStartedBefore)();
export type GetHrisTimesheetsParameterStartedBefore = typeof GetHrisTimesheetsParameterStartedBefore.infer;

export const GetHrisTimesheetsParameterStartedAfter = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterStartedAfter)();
export type GetHrisTimesheetsParameterStartedAfter = typeof GetHrisTimesheetsParameterStartedAfter.infer;

export const GetHrisTimesheetsParameterEndedBefore = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterEndedBefore)();
export type GetHrisTimesheetsParameterEndedBefore = typeof GetHrisTimesheetsParameterEndedBefore.infer;

export const GetHrisTimesheetsParameterEndedAfter = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsParameterEndedAfter)();
export type GetHrisTimesheetsParameterEndedAfter = typeof GetHrisTimesheetsParameterEndedAfter.infer;

export const GetHrisTimesheetsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisTimesheetsPositiveResponse)();
export type GetHrisTimesheetsPositiveResponse = typeof GetHrisTimesheetsPositiveResponse.infer;

export const GetHrisPerformanceReviewCyclesParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewCyclesParameterCursor)();
export type GetHrisPerformanceReviewCyclesParameterCursor = typeof GetHrisPerformanceReviewCyclesParameterCursor.infer;

export const GetHrisPerformanceReviewCyclesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewCyclesParameterPageSize)();
export type GetHrisPerformanceReviewCyclesParameterPageSize = typeof GetHrisPerformanceReviewCyclesParameterPageSize.infer;

export const GetHrisPerformanceReviewCyclesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewCyclesParameterUpdatedAfter)();
export type GetHrisPerformanceReviewCyclesParameterUpdatedAfter = typeof GetHrisPerformanceReviewCyclesParameterUpdatedAfter.infer;

export const GetHrisPerformanceReviewCyclesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewCyclesParameterIncludeDeleted)();
export type GetHrisPerformanceReviewCyclesParameterIncludeDeleted = typeof GetHrisPerformanceReviewCyclesParameterIncludeDeleted.infer;

export const GetHrisPerformanceReviewCyclesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewCyclesParameterIgnoreUnsupportedFilters)();
export type GetHrisPerformanceReviewCyclesParameterIgnoreUnsupportedFilters = typeof GetHrisPerformanceReviewCyclesParameterIgnoreUnsupportedFilters.infer;

export const GetHrisPerformanceReviewCyclesParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewCyclesParameterIds)();
export type GetHrisPerformanceReviewCyclesParameterIds = typeof GetHrisPerformanceReviewCyclesParameterIds.infer;

export const GetHrisPerformanceReviewCyclesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewCyclesParameterRemoteIds)();
export type GetHrisPerformanceReviewCyclesParameterRemoteIds = typeof GetHrisPerformanceReviewCyclesParameterRemoteIds.infer;

export const GetHrisPerformanceReviewCyclesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewCyclesPositiveResponse)();
export type GetHrisPerformanceReviewCyclesPositiveResponse = typeof GetHrisPerformanceReviewCyclesPositiveResponse.infer;

export const GetHrisPerformanceReviewsParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsParameterCursor)();
export type GetHrisPerformanceReviewsParameterCursor = typeof GetHrisPerformanceReviewsParameterCursor.infer;

export const GetHrisPerformanceReviewsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsParameterPageSize)();
export type GetHrisPerformanceReviewsParameterPageSize = typeof GetHrisPerformanceReviewsParameterPageSize.infer;

export const GetHrisPerformanceReviewsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsParameterUpdatedAfter)();
export type GetHrisPerformanceReviewsParameterUpdatedAfter = typeof GetHrisPerformanceReviewsParameterUpdatedAfter.infer;

export const GetHrisPerformanceReviewsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsParameterIncludeDeleted)();
export type GetHrisPerformanceReviewsParameterIncludeDeleted = typeof GetHrisPerformanceReviewsParameterIncludeDeleted.infer;

export const GetHrisPerformanceReviewsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsParameterIgnoreUnsupportedFilters)();
export type GetHrisPerformanceReviewsParameterIgnoreUnsupportedFilters = typeof GetHrisPerformanceReviewsParameterIgnoreUnsupportedFilters.infer;

export const GetHrisPerformanceReviewsParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsParameterIds)();
export type GetHrisPerformanceReviewsParameterIds = typeof GetHrisPerformanceReviewsParameterIds.infer;

export const GetHrisPerformanceReviewsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsParameterRemoteIds)();
export type GetHrisPerformanceReviewsParameterRemoteIds = typeof GetHrisPerformanceReviewsParameterRemoteIds.infer;

export const GetHrisPerformanceReviewsParameterTypes = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsParameterTypes)();
export type GetHrisPerformanceReviewsParameterTypes = typeof GetHrisPerformanceReviewsParameterTypes.infer;

export const GetHrisPerformanceReviewsParameterReviewCycleIds = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsParameterReviewCycleIds)();
export type GetHrisPerformanceReviewsParameterReviewCycleIds = typeof GetHrisPerformanceReviewsParameterReviewCycleIds.infer;

export const GetHrisPerformanceReviewsParameterRevieweeIds = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsParameterRevieweeIds)();
export type GetHrisPerformanceReviewsParameterRevieweeIds = typeof GetHrisPerformanceReviewsParameterRevieweeIds.infer;

export const GetHrisPerformanceReviewsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisPerformanceReviewsPositiveResponse)();
export type GetHrisPerformanceReviewsPositiveResponse = typeof GetHrisPerformanceReviewsPositiveResponse.infer;

export const GetHrisSkillsParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisSkillsParameterIds)();
export type GetHrisSkillsParameterIds = typeof GetHrisSkillsParameterIds.infer;

export const GetHrisSkillsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisSkillsParameterRemoteIds)();
export type GetHrisSkillsParameterRemoteIds = typeof GetHrisSkillsParameterRemoteIds.infer;

export const GetHrisSkillsParameterNameContains = /* @__PURE__ */ (() => __schemas.GetHrisSkillsParameterNameContains)();
export type GetHrisSkillsParameterNameContains = typeof GetHrisSkillsParameterNameContains.infer;

export const GetHrisSkillsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisSkillsPositiveResponse)();
export type GetHrisSkillsPositiveResponse = typeof GetHrisSkillsPositiveResponse.infer;

export const PostHrisSkillsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostHrisSkillsPositiveResponse)();
export type PostHrisSkillsPositiveResponse = typeof PostHrisSkillsPositiveResponse.infer;

export const PostHrisSkillsRequestBody = /* @__PURE__ */ (() => __schemas.PostHrisSkillsRequestBody)();
export type PostHrisSkillsRequestBody = typeof PostHrisSkillsRequestBody.infer;

export const PatchHrisSkillsSkillIdParameterSkillId = /* @__PURE__ */ (() => __schemas.PatchHrisSkillsSkillIdParameterSkillId)();
export type PatchHrisSkillsSkillIdParameterSkillId = typeof PatchHrisSkillsSkillIdParameterSkillId.infer;

export const PatchHrisSkillsSkillIdPositiveResponse = /* @__PURE__ */ (() => __schemas.PatchHrisSkillsSkillIdPositiveResponse)();
export type PatchHrisSkillsSkillIdPositiveResponse = typeof PatchHrisSkillsSkillIdPositiveResponse.infer;

export const PatchHrisSkillsSkillIdRequestBody = /* @__PURE__ */ (() => __schemas.PatchHrisSkillsSkillIdRequestBody)();
export type PatchHrisSkillsSkillIdRequestBody = typeof PatchHrisSkillsSkillIdRequestBody.infer;

export const DeleteHrisSkillsSkillIdParameterSkillId = /* @__PURE__ */ (() => __schemas.DeleteHrisSkillsSkillIdParameterSkillId)();
export type DeleteHrisSkillsSkillIdParameterSkillId = typeof DeleteHrisSkillsSkillIdParameterSkillId.infer;

export const DeleteHrisSkillsSkillIdPositiveResponse = /* @__PURE__ */ (() => __schemas.DeleteHrisSkillsSkillIdPositiveResponse)();
export type DeleteHrisSkillsSkillIdPositiveResponse = typeof DeleteHrisSkillsSkillIdPositiveResponse.infer;

export const DeleteHrisSkillsSkillIdRequestBody = /* @__PURE__ */ (() => __schemas.DeleteHrisSkillsSkillIdRequestBody)();
export type DeleteHrisSkillsSkillIdRequestBody = typeof DeleteHrisSkillsSkillIdRequestBody.infer;

export const GetHrisEmployeeSkillAssignmentsParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeSkillAssignmentsParameterIds)();
export type GetHrisEmployeeSkillAssignmentsParameterIds = typeof GetHrisEmployeeSkillAssignmentsParameterIds.infer;

export const GetHrisEmployeeSkillAssignmentsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeSkillAssignmentsParameterRemoteIds)();
export type GetHrisEmployeeSkillAssignmentsParameterRemoteIds = typeof GetHrisEmployeeSkillAssignmentsParameterRemoteIds.infer;

export const GetHrisEmployeeSkillAssignmentsParameterEmployeeIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeSkillAssignmentsParameterEmployeeIds)();
export type GetHrisEmployeeSkillAssignmentsParameterEmployeeIds = typeof GetHrisEmployeeSkillAssignmentsParameterEmployeeIds.infer;

export const GetHrisEmployeeSkillAssignmentsParameterSkillIds = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeSkillAssignmentsParameterSkillIds)();
export type GetHrisEmployeeSkillAssignmentsParameterSkillIds = typeof GetHrisEmployeeSkillAssignmentsParameterSkillIds.infer;

export const GetHrisEmployeeSkillAssignmentsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisEmployeeSkillAssignmentsPositiveResponse)();
export type GetHrisEmployeeSkillAssignmentsPositiveResponse = typeof GetHrisEmployeeSkillAssignmentsPositiveResponse.infer;

export const PostHrisEmployeeSkillAssignmentsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostHrisEmployeeSkillAssignmentsPositiveResponse)();
export type PostHrisEmployeeSkillAssignmentsPositiveResponse = typeof PostHrisEmployeeSkillAssignmentsPositiveResponse.infer;

export const PostHrisEmployeeSkillAssignmentsRequestBody = /* @__PURE__ */ (() => __schemas.PostHrisEmployeeSkillAssignmentsRequestBody)();
export type PostHrisEmployeeSkillAssignmentsRequestBody = typeof PostHrisEmployeeSkillAssignmentsRequestBody.infer;

export const PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId = /* @__PURE__ */ (() => __schemas.PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId)();
export type PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId = typeof PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId.infer;

export const PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse = /* @__PURE__ */ (() => __schemas.PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse)();
export type PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse = typeof PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse.infer;

export const PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody = /* @__PURE__ */ (() => __schemas.PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody)();
export type PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody = typeof PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody.infer;

export const DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId = /* @__PURE__ */ (() => __schemas.DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId)();
export type DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId = typeof DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId.infer;

export const DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse = /* @__PURE__ */ (() => __schemas.DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse)();
export type DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse = typeof DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse.infer;

export const DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody = /* @__PURE__ */ (() => __schemas.DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody)();
export type DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody = typeof DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody.infer;

export const GetHrisStaffingEntitiesParameterCursor = /* @__PURE__ */ (() => __schemas.GetHrisStaffingEntitiesParameterCursor)();
export type GetHrisStaffingEntitiesParameterCursor = typeof GetHrisStaffingEntitiesParameterCursor.infer;

export const GetHrisStaffingEntitiesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetHrisStaffingEntitiesParameterPageSize)();
export type GetHrisStaffingEntitiesParameterPageSize = typeof GetHrisStaffingEntitiesParameterPageSize.infer;

export const GetHrisStaffingEntitiesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetHrisStaffingEntitiesParameterUpdatedAfter)();
export type GetHrisStaffingEntitiesParameterUpdatedAfter = typeof GetHrisStaffingEntitiesParameterUpdatedAfter.infer;

export const GetHrisStaffingEntitiesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetHrisStaffingEntitiesParameterIncludeDeleted)();
export type GetHrisStaffingEntitiesParameterIncludeDeleted = typeof GetHrisStaffingEntitiesParameterIncludeDeleted.infer;

export const GetHrisStaffingEntitiesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetHrisStaffingEntitiesParameterIgnoreUnsupportedFilters)();
export type GetHrisStaffingEntitiesParameterIgnoreUnsupportedFilters = typeof GetHrisStaffingEntitiesParameterIgnoreUnsupportedFilters.infer;

export const GetHrisStaffingEntitiesParameterIds = /* @__PURE__ */ (() => __schemas.GetHrisStaffingEntitiesParameterIds)();
export type GetHrisStaffingEntitiesParameterIds = typeof GetHrisStaffingEntitiesParameterIds.infer;

export const GetHrisStaffingEntitiesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetHrisStaffingEntitiesParameterRemoteIds)();
export type GetHrisStaffingEntitiesParameterRemoteIds = typeof GetHrisStaffingEntitiesParameterRemoteIds.infer;

export const GetHrisStaffingEntitiesParameterModelTypes = /* @__PURE__ */ (() => __schemas.GetHrisStaffingEntitiesParameterModelTypes)();
export type GetHrisStaffingEntitiesParameterModelTypes = typeof GetHrisStaffingEntitiesParameterModelTypes.infer;

export const GetHrisStaffingEntitiesParameterStatuses = /* @__PURE__ */ (() => __schemas.GetHrisStaffingEntitiesParameterStatuses)();
export type GetHrisStaffingEntitiesParameterStatuses = typeof GetHrisStaffingEntitiesParameterStatuses.infer;

export const GetHrisStaffingEntitiesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetHrisStaffingEntitiesPositiveResponse)();
export type GetHrisStaffingEntitiesPositiveResponse = typeof GetHrisStaffingEntitiesPositiveResponse.infer;

export const GetAtsApplicationsParameterCursor = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterCursor)();
export type GetAtsApplicationsParameterCursor = typeof GetAtsApplicationsParameterCursor.infer;

export const GetAtsApplicationsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterPageSize)();
export type GetAtsApplicationsParameterPageSize = typeof GetAtsApplicationsParameterPageSize.infer;

export const GetAtsApplicationsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterUpdatedAfter)();
export type GetAtsApplicationsParameterUpdatedAfter = typeof GetAtsApplicationsParameterUpdatedAfter.infer;

export const GetAtsApplicationsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterIncludeDeleted)();
export type GetAtsApplicationsParameterIncludeDeleted = typeof GetAtsApplicationsParameterIncludeDeleted.infer;

export const GetAtsApplicationsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterIgnoreUnsupportedFilters)();
export type GetAtsApplicationsParameterIgnoreUnsupportedFilters = typeof GetAtsApplicationsParameterIgnoreUnsupportedFilters.infer;

export const GetAtsApplicationsParameterIds = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterIds)();
export type GetAtsApplicationsParameterIds = typeof GetAtsApplicationsParameterIds.infer;

export const GetAtsApplicationsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterRemoteIds)();
export type GetAtsApplicationsParameterRemoteIds = typeof GetAtsApplicationsParameterRemoteIds.infer;

export const GetAtsApplicationsParameterOutcome = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterOutcome)();
export type GetAtsApplicationsParameterOutcome = typeof GetAtsApplicationsParameterOutcome.infer;

export const GetAtsApplicationsParameterOutcomes = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterOutcomes)();
export type GetAtsApplicationsParameterOutcomes = typeof GetAtsApplicationsParameterOutcomes.infer;

export const GetAtsApplicationsParameterJobIds = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterJobIds)();
export type GetAtsApplicationsParameterJobIds = typeof GetAtsApplicationsParameterJobIds.infer;

export const GetAtsApplicationsParameterJobRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterJobRemoteIds)();
export type GetAtsApplicationsParameterJobRemoteIds = typeof GetAtsApplicationsParameterJobRemoteIds.infer;

export const GetAtsApplicationsParameterCurrentStageIds = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterCurrentStageIds)();
export type GetAtsApplicationsParameterCurrentStageIds = typeof GetAtsApplicationsParameterCurrentStageIds.infer;

export const GetAtsApplicationsParameterRemoteCreatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsParameterRemoteCreatedAfter)();
export type GetAtsApplicationsParameterRemoteCreatedAfter = typeof GetAtsApplicationsParameterRemoteCreatedAfter.infer;

export const GetAtsApplicationsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsPositiveResponse)();
export type GetAtsApplicationsPositiveResponse = typeof GetAtsApplicationsPositiveResponse.infer;

export const PutAtsApplicationsApplicationIdStageParameterApplicationId = /* @__PURE__ */ (() => __schemas.PutAtsApplicationsApplicationIdStageParameterApplicationId)();
export type PutAtsApplicationsApplicationIdStageParameterApplicationId = typeof PutAtsApplicationsApplicationIdStageParameterApplicationId.infer;

export const PutAtsApplicationsApplicationIdStagePositiveResponse = /* @__PURE__ */ (() => __schemas.PutAtsApplicationsApplicationIdStagePositiveResponse)();
export type PutAtsApplicationsApplicationIdStagePositiveResponse = typeof PutAtsApplicationsApplicationIdStagePositiveResponse.infer;

export const PutAtsApplicationsApplicationIdStageRequestBody = /* @__PURE__ */ (() => __schemas.PutAtsApplicationsApplicationIdStageRequestBody)();
export type PutAtsApplicationsApplicationIdStageRequestBody = typeof PutAtsApplicationsApplicationIdStageRequestBody.infer;

export const PostAtsApplicationsApplicationIdResultLinksParameterApplicationId = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdResultLinksParameterApplicationId)();
export type PostAtsApplicationsApplicationIdResultLinksParameterApplicationId = typeof PostAtsApplicationsApplicationIdResultLinksParameterApplicationId.infer;

export const PostAtsApplicationsApplicationIdResultLinksPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdResultLinksPositiveResponse)();
export type PostAtsApplicationsApplicationIdResultLinksPositiveResponse = typeof PostAtsApplicationsApplicationIdResultLinksPositiveResponse.infer;

export const PostAtsApplicationsApplicationIdResultLinksRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdResultLinksRequestBody)();
export type PostAtsApplicationsApplicationIdResultLinksRequestBody = typeof PostAtsApplicationsApplicationIdResultLinksRequestBody.infer;

export const PostAtsApplicationsApplicationIdNotesParameterApplicationId = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdNotesParameterApplicationId)();
export type PostAtsApplicationsApplicationIdNotesParameterApplicationId = typeof PostAtsApplicationsApplicationIdNotesParameterApplicationId.infer;

export const PostAtsApplicationsApplicationIdNotesPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdNotesPositiveResponse)();
export type PostAtsApplicationsApplicationIdNotesPositiveResponse = typeof PostAtsApplicationsApplicationIdNotesPositiveResponse.infer;

export const PostAtsApplicationsApplicationIdNotesRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdNotesRequestBody)();
export type PostAtsApplicationsApplicationIdNotesRequestBody = typeof PostAtsApplicationsApplicationIdNotesRequestBody.infer;

export const GetAtsApplicationsApplicationIdAttachmentsParameterApplicationId = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsApplicationIdAttachmentsParameterApplicationId)();
export type GetAtsApplicationsApplicationIdAttachmentsParameterApplicationId = typeof GetAtsApplicationsApplicationIdAttachmentsParameterApplicationId.infer;

export const GetAtsApplicationsApplicationIdAttachmentsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsApplicationsApplicationIdAttachmentsPositiveResponse)();
export type GetAtsApplicationsApplicationIdAttachmentsPositiveResponse = typeof GetAtsApplicationsApplicationIdAttachmentsPositiveResponse.infer;

export const PostAtsApplicationsApplicationIdAttachmentsParameterApplicationId = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdAttachmentsParameterApplicationId)();
export type PostAtsApplicationsApplicationIdAttachmentsParameterApplicationId = typeof PostAtsApplicationsApplicationIdAttachmentsParameterApplicationId.infer;

export const PostAtsApplicationsApplicationIdAttachmentsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdAttachmentsPositiveResponse)();
export type PostAtsApplicationsApplicationIdAttachmentsPositiveResponse = typeof PostAtsApplicationsApplicationIdAttachmentsPositiveResponse.infer;

export const PostAtsApplicationsApplicationIdAttachmentsRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdAttachmentsRequestBody)();
export type PostAtsApplicationsApplicationIdAttachmentsRequestBody = typeof PostAtsApplicationsApplicationIdAttachmentsRequestBody.infer;

export const PostAtsApplicationsApplicationIdRejectParameterApplicationId = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdRejectParameterApplicationId)();
export type PostAtsApplicationsApplicationIdRejectParameterApplicationId = typeof PostAtsApplicationsApplicationIdRejectParameterApplicationId.infer;

export const PostAtsApplicationsApplicationIdRejectPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdRejectPositiveResponse)();
export type PostAtsApplicationsApplicationIdRejectPositiveResponse = typeof PostAtsApplicationsApplicationIdRejectPositiveResponse.infer;

export const PostAtsApplicationsApplicationIdRejectRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdRejectRequestBody)();
export type PostAtsApplicationsApplicationIdRejectRequestBody = typeof PostAtsApplicationsApplicationIdRejectRequestBody.infer;

export const PostAtsApplicationsApplicationIdInterviewsParameterApplicationId = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdInterviewsParameterApplicationId)();
export type PostAtsApplicationsApplicationIdInterviewsParameterApplicationId = typeof PostAtsApplicationsApplicationIdInterviewsParameterApplicationId.infer;

export const PostAtsApplicationsApplicationIdInterviewsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdInterviewsPositiveResponse)();
export type PostAtsApplicationsApplicationIdInterviewsPositiveResponse = typeof PostAtsApplicationsApplicationIdInterviewsPositiveResponse.infer;

export const PostAtsApplicationsApplicationIdInterviewsRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsApplicationsApplicationIdInterviewsRequestBody)();
export type PostAtsApplicationsApplicationIdInterviewsRequestBody = typeof PostAtsApplicationsApplicationIdInterviewsRequestBody.infer;

export const PatchAtsApplicationsApplicationIdInterviewsParameterApplicationId = /* @__PURE__ */ (() => __schemas.PatchAtsApplicationsApplicationIdInterviewsParameterApplicationId)();
export type PatchAtsApplicationsApplicationIdInterviewsParameterApplicationId = typeof PatchAtsApplicationsApplicationIdInterviewsParameterApplicationId.infer;

export const PatchAtsApplicationsApplicationIdInterviewsPositiveResponse = /* @__PURE__ */ (() => __schemas.PatchAtsApplicationsApplicationIdInterviewsPositiveResponse)();
export type PatchAtsApplicationsApplicationIdInterviewsPositiveResponse = typeof PatchAtsApplicationsApplicationIdInterviewsPositiveResponse.infer;

export const PatchAtsApplicationsApplicationIdInterviewsRequestBody = /* @__PURE__ */ (() => __schemas.PatchAtsApplicationsApplicationIdInterviewsRequestBody)();
export type PatchAtsApplicationsApplicationIdInterviewsRequestBody = typeof PatchAtsApplicationsApplicationIdInterviewsRequestBody.infer;

export const GetAtsCandidatesParameterCursor = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterCursor)();
export type GetAtsCandidatesParameterCursor = typeof GetAtsCandidatesParameterCursor.infer;

export const GetAtsCandidatesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterPageSize)();
export type GetAtsCandidatesParameterPageSize = typeof GetAtsCandidatesParameterPageSize.infer;

export const GetAtsCandidatesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterUpdatedAfter)();
export type GetAtsCandidatesParameterUpdatedAfter = typeof GetAtsCandidatesParameterUpdatedAfter.infer;

export const GetAtsCandidatesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterIncludeDeleted)();
export type GetAtsCandidatesParameterIncludeDeleted = typeof GetAtsCandidatesParameterIncludeDeleted.infer;

export const GetAtsCandidatesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterIgnoreUnsupportedFilters)();
export type GetAtsCandidatesParameterIgnoreUnsupportedFilters = typeof GetAtsCandidatesParameterIgnoreUnsupportedFilters.infer;

export const GetAtsCandidatesParameterIds = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterIds)();
export type GetAtsCandidatesParameterIds = typeof GetAtsCandidatesParameterIds.infer;

export const GetAtsCandidatesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterRemoteIds)();
export type GetAtsCandidatesParameterRemoteIds = typeof GetAtsCandidatesParameterRemoteIds.infer;

export const GetAtsCandidatesParameterEmail = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterEmail)();
export type GetAtsCandidatesParameterEmail = typeof GetAtsCandidatesParameterEmail.infer;

export const GetAtsCandidatesParameterJobIds = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterJobIds)();
export type GetAtsCandidatesParameterJobIds = typeof GetAtsCandidatesParameterJobIds.infer;

export const GetAtsCandidatesParameterFirstName = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterFirstName)();
export type GetAtsCandidatesParameterFirstName = typeof GetAtsCandidatesParameterFirstName.infer;

export const GetAtsCandidatesParameterLastName = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesParameterLastName)();
export type GetAtsCandidatesParameterLastName = typeof GetAtsCandidatesParameterLastName.infer;

export const GetAtsCandidatesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesPositiveResponse)();
export type GetAtsCandidatesPositiveResponse = typeof GetAtsCandidatesPositiveResponse.infer;

export const PostAtsCandidatesPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesPositiveResponse)();
export type PostAtsCandidatesPositiveResponse = typeof PostAtsCandidatesPositiveResponse.infer;

export const PostAtsCandidatesRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesRequestBody)();
export type PostAtsCandidatesRequestBody = typeof PostAtsCandidatesRequestBody.infer;

export const GetAtsCandidatesCandidateIdAttachmentsParameterCandidateId = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesCandidateIdAttachmentsParameterCandidateId)();
export type GetAtsCandidatesCandidateIdAttachmentsParameterCandidateId = typeof GetAtsCandidatesCandidateIdAttachmentsParameterCandidateId.infer;

export const GetAtsCandidatesCandidateIdAttachmentsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsCandidatesCandidateIdAttachmentsPositiveResponse)();
export type GetAtsCandidatesCandidateIdAttachmentsPositiveResponse = typeof GetAtsCandidatesCandidateIdAttachmentsPositiveResponse.infer;

export const PostAtsCandidatesCandidateIdAttachmentsParameterCandidateId = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesCandidateIdAttachmentsParameterCandidateId)();
export type PostAtsCandidatesCandidateIdAttachmentsParameterCandidateId = typeof PostAtsCandidatesCandidateIdAttachmentsParameterCandidateId.infer;

export const PostAtsCandidatesCandidateIdAttachmentsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesCandidateIdAttachmentsPositiveResponse)();
export type PostAtsCandidatesCandidateIdAttachmentsPositiveResponse = typeof PostAtsCandidatesCandidateIdAttachmentsPositiveResponse.infer;

export const PostAtsCandidatesCandidateIdAttachmentsRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesCandidateIdAttachmentsRequestBody)();
export type PostAtsCandidatesCandidateIdAttachmentsRequestBody = typeof PostAtsCandidatesCandidateIdAttachmentsRequestBody.infer;

export const PostAtsCandidatesCandidateIdResultLinksParameterCandidateId = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesCandidateIdResultLinksParameterCandidateId)();
export type PostAtsCandidatesCandidateIdResultLinksParameterCandidateId = typeof PostAtsCandidatesCandidateIdResultLinksParameterCandidateId.infer;

export const PostAtsCandidatesCandidateIdResultLinksPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesCandidateIdResultLinksPositiveResponse)();
export type PostAtsCandidatesCandidateIdResultLinksPositiveResponse = typeof PostAtsCandidatesCandidateIdResultLinksPositiveResponse.infer;

export const PostAtsCandidatesCandidateIdResultLinksRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesCandidateIdResultLinksRequestBody)();
export type PostAtsCandidatesCandidateIdResultLinksRequestBody = typeof PostAtsCandidatesCandidateIdResultLinksRequestBody.infer;

export const PostAtsCandidatesCandidateIdTagsParameterCandidateId = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesCandidateIdTagsParameterCandidateId)();
export type PostAtsCandidatesCandidateIdTagsParameterCandidateId = typeof PostAtsCandidatesCandidateIdTagsParameterCandidateId.infer;

export const PostAtsCandidatesCandidateIdTagsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesCandidateIdTagsPositiveResponse)();
export type PostAtsCandidatesCandidateIdTagsPositiveResponse = typeof PostAtsCandidatesCandidateIdTagsPositiveResponse.infer;

export const PostAtsCandidatesCandidateIdTagsRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsCandidatesCandidateIdTagsRequestBody)();
export type PostAtsCandidatesCandidateIdTagsRequestBody = typeof PostAtsCandidatesCandidateIdTagsRequestBody.infer;

export const DeleteAtsCandidatesCandidateIdTagsParameterCandidateId = /* @__PURE__ */ (() => __schemas.DeleteAtsCandidatesCandidateIdTagsParameterCandidateId)();
export type DeleteAtsCandidatesCandidateIdTagsParameterCandidateId = typeof DeleteAtsCandidatesCandidateIdTagsParameterCandidateId.infer;

export const DeleteAtsCandidatesCandidateIdTagsPositiveResponse = /* @__PURE__ */ (() => __schemas.DeleteAtsCandidatesCandidateIdTagsPositiveResponse)();
export type DeleteAtsCandidatesCandidateIdTagsPositiveResponse = typeof DeleteAtsCandidatesCandidateIdTagsPositiveResponse.infer;

export const DeleteAtsCandidatesCandidateIdTagsRequestBody = /* @__PURE__ */ (() => __schemas.DeleteAtsCandidatesCandidateIdTagsRequestBody)();
export type DeleteAtsCandidatesCandidateIdTagsRequestBody = typeof DeleteAtsCandidatesCandidateIdTagsRequestBody.infer;

export const GetAtsTagsParameterCursor = /* @__PURE__ */ (() => __schemas.GetAtsTagsParameterCursor)();
export type GetAtsTagsParameterCursor = typeof GetAtsTagsParameterCursor.infer;

export const GetAtsTagsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAtsTagsParameterPageSize)();
export type GetAtsTagsParameterPageSize = typeof GetAtsTagsParameterPageSize.infer;

export const GetAtsTagsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsTagsParameterUpdatedAfter)();
export type GetAtsTagsParameterUpdatedAfter = typeof GetAtsTagsParameterUpdatedAfter.infer;

export const GetAtsTagsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetAtsTagsParameterIncludeDeleted)();
export type GetAtsTagsParameterIncludeDeleted = typeof GetAtsTagsParameterIncludeDeleted.infer;

export const GetAtsTagsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetAtsTagsParameterIgnoreUnsupportedFilters)();
export type GetAtsTagsParameterIgnoreUnsupportedFilters = typeof GetAtsTagsParameterIgnoreUnsupportedFilters.infer;

export const GetAtsTagsParameterIds = /* @__PURE__ */ (() => __schemas.GetAtsTagsParameterIds)();
export type GetAtsTagsParameterIds = typeof GetAtsTagsParameterIds.infer;

export const GetAtsTagsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsTagsParameterRemoteIds)();
export type GetAtsTagsParameterRemoteIds = typeof GetAtsTagsParameterRemoteIds.infer;

export const GetAtsTagsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsTagsPositiveResponse)();
export type GetAtsTagsPositiveResponse = typeof GetAtsTagsPositiveResponse.infer;

export const GetAtsApplicationStagesParameterCursor = /* @__PURE__ */ (() => __schemas.GetAtsApplicationStagesParameterCursor)();
export type GetAtsApplicationStagesParameterCursor = typeof GetAtsApplicationStagesParameterCursor.infer;

export const GetAtsApplicationStagesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAtsApplicationStagesParameterPageSize)();
export type GetAtsApplicationStagesParameterPageSize = typeof GetAtsApplicationStagesParameterPageSize.infer;

export const GetAtsApplicationStagesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsApplicationStagesParameterUpdatedAfter)();
export type GetAtsApplicationStagesParameterUpdatedAfter = typeof GetAtsApplicationStagesParameterUpdatedAfter.infer;

export const GetAtsApplicationStagesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetAtsApplicationStagesParameterIncludeDeleted)();
export type GetAtsApplicationStagesParameterIncludeDeleted = typeof GetAtsApplicationStagesParameterIncludeDeleted.infer;

export const GetAtsApplicationStagesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetAtsApplicationStagesParameterIgnoreUnsupportedFilters)();
export type GetAtsApplicationStagesParameterIgnoreUnsupportedFilters = typeof GetAtsApplicationStagesParameterIgnoreUnsupportedFilters.infer;

export const GetAtsApplicationStagesParameterIds = /* @__PURE__ */ (() => __schemas.GetAtsApplicationStagesParameterIds)();
export type GetAtsApplicationStagesParameterIds = typeof GetAtsApplicationStagesParameterIds.infer;

export const GetAtsApplicationStagesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsApplicationStagesParameterRemoteIds)();
export type GetAtsApplicationStagesParameterRemoteIds = typeof GetAtsApplicationStagesParameterRemoteIds.infer;

export const GetAtsApplicationStagesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsApplicationStagesPositiveResponse)();
export type GetAtsApplicationStagesPositiveResponse = typeof GetAtsApplicationStagesPositiveResponse.infer;

export const GetAtsJobsParameterCursor = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterCursor)();
export type GetAtsJobsParameterCursor = typeof GetAtsJobsParameterCursor.infer;

export const GetAtsJobsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterPageSize)();
export type GetAtsJobsParameterPageSize = typeof GetAtsJobsParameterPageSize.infer;

export const GetAtsJobsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterUpdatedAfter)();
export type GetAtsJobsParameterUpdatedAfter = typeof GetAtsJobsParameterUpdatedAfter.infer;

export const GetAtsJobsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterIncludeDeleted)();
export type GetAtsJobsParameterIncludeDeleted = typeof GetAtsJobsParameterIncludeDeleted.infer;

export const GetAtsJobsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterIgnoreUnsupportedFilters)();
export type GetAtsJobsParameterIgnoreUnsupportedFilters = typeof GetAtsJobsParameterIgnoreUnsupportedFilters.infer;

export const GetAtsJobsParameterIds = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterIds)();
export type GetAtsJobsParameterIds = typeof GetAtsJobsParameterIds.infer;

export const GetAtsJobsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterRemoteIds)();
export type GetAtsJobsParameterRemoteIds = typeof GetAtsJobsParameterRemoteIds.infer;

export const GetAtsJobsParameterJobCodes = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterJobCodes)();
export type GetAtsJobsParameterJobCodes = typeof GetAtsJobsParameterJobCodes.infer;

export const GetAtsJobsParameterPostUrl = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterPostUrl)();
export type GetAtsJobsParameterPostUrl = typeof GetAtsJobsParameterPostUrl.infer;

export const GetAtsJobsParameterStatus = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterStatus)();
export type GetAtsJobsParameterStatus = typeof GetAtsJobsParameterStatus.infer;

export const GetAtsJobsParameterStatuses = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterStatuses)();
export type GetAtsJobsParameterStatuses = typeof GetAtsJobsParameterStatuses.infer;

export const GetAtsJobsParameterEmploymentTypes = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterEmploymentTypes)();
export type GetAtsJobsParameterEmploymentTypes = typeof GetAtsJobsParameterEmploymentTypes.infer;

export const GetAtsJobsParameterVisibilities = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterVisibilities)();
export type GetAtsJobsParameterVisibilities = typeof GetAtsJobsParameterVisibilities.infer;

export const GetAtsJobsParameterRemoteCreatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterRemoteCreatedAfter)();
export type GetAtsJobsParameterRemoteCreatedAfter = typeof GetAtsJobsParameterRemoteCreatedAfter.infer;

export const GetAtsJobsParameterNameContains = /* @__PURE__ */ (() => __schemas.GetAtsJobsParameterNameContains)();
export type GetAtsJobsParameterNameContains = typeof GetAtsJobsParameterNameContains.infer;

export const GetAtsJobsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsJobsPositiveResponse)();
export type GetAtsJobsPositiveResponse = typeof GetAtsJobsPositiveResponse.infer;

export const PostAtsJobsJobIdApplicationsParameterJobId = /* @__PURE__ */ (() => __schemas.PostAtsJobsJobIdApplicationsParameterJobId)();
export type PostAtsJobsJobIdApplicationsParameterJobId = typeof PostAtsJobsJobIdApplicationsParameterJobId.infer;

export const PostAtsJobsJobIdApplicationsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsJobsJobIdApplicationsPositiveResponse)();
export type PostAtsJobsJobIdApplicationsPositiveResponse = typeof PostAtsJobsJobIdApplicationsPositiveResponse.infer;

export const PostAtsJobsJobIdApplicationsRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsJobsJobIdApplicationsRequestBody)();
export type PostAtsJobsJobIdApplicationsRequestBody = typeof PostAtsJobsJobIdApplicationsRequestBody.infer;

export const GetAtsUsersParameterCursor = /* @__PURE__ */ (() => __schemas.GetAtsUsersParameterCursor)();
export type GetAtsUsersParameterCursor = typeof GetAtsUsersParameterCursor.infer;

export const GetAtsUsersParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAtsUsersParameterPageSize)();
export type GetAtsUsersParameterPageSize = typeof GetAtsUsersParameterPageSize.infer;

export const GetAtsUsersParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsUsersParameterUpdatedAfter)();
export type GetAtsUsersParameterUpdatedAfter = typeof GetAtsUsersParameterUpdatedAfter.infer;

export const GetAtsUsersParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetAtsUsersParameterIncludeDeleted)();
export type GetAtsUsersParameterIncludeDeleted = typeof GetAtsUsersParameterIncludeDeleted.infer;

export const GetAtsUsersParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetAtsUsersParameterIgnoreUnsupportedFilters)();
export type GetAtsUsersParameterIgnoreUnsupportedFilters = typeof GetAtsUsersParameterIgnoreUnsupportedFilters.infer;

export const GetAtsUsersParameterIds = /* @__PURE__ */ (() => __schemas.GetAtsUsersParameterIds)();
export type GetAtsUsersParameterIds = typeof GetAtsUsersParameterIds.infer;

export const GetAtsUsersParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsUsersParameterRemoteIds)();
export type GetAtsUsersParameterRemoteIds = typeof GetAtsUsersParameterRemoteIds.infer;

export const GetAtsUsersParameterEmails = /* @__PURE__ */ (() => __schemas.GetAtsUsersParameterEmails)();
export type GetAtsUsersParameterEmails = typeof GetAtsUsersParameterEmails.infer;

export const GetAtsUsersPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsUsersPositiveResponse)();
export type GetAtsUsersPositiveResponse = typeof GetAtsUsersPositiveResponse.infer;

export const GetAtsRolesParameterCursor = /* @__PURE__ */ (() => __schemas.GetAtsRolesParameterCursor)();
export type GetAtsRolesParameterCursor = typeof GetAtsRolesParameterCursor.infer;

export const GetAtsRolesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAtsRolesParameterPageSize)();
export type GetAtsRolesParameterPageSize = typeof GetAtsRolesParameterPageSize.infer;

export const GetAtsRolesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsRolesParameterUpdatedAfter)();
export type GetAtsRolesParameterUpdatedAfter = typeof GetAtsRolesParameterUpdatedAfter.infer;

export const GetAtsRolesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetAtsRolesParameterIncludeDeleted)();
export type GetAtsRolesParameterIncludeDeleted = typeof GetAtsRolesParameterIncludeDeleted.infer;

export const GetAtsRolesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetAtsRolesParameterIgnoreUnsupportedFilters)();
export type GetAtsRolesParameterIgnoreUnsupportedFilters = typeof GetAtsRolesParameterIgnoreUnsupportedFilters.infer;

export const GetAtsRolesParameterIds = /* @__PURE__ */ (() => __schemas.GetAtsRolesParameterIds)();
export type GetAtsRolesParameterIds = typeof GetAtsRolesParameterIds.infer;

export const GetAtsRolesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsRolesParameterRemoteIds)();
export type GetAtsRolesParameterRemoteIds = typeof GetAtsRolesParameterRemoteIds.infer;

export const GetAtsRolesParameterScopes = /* @__PURE__ */ (() => __schemas.GetAtsRolesParameterScopes)();
export type GetAtsRolesParameterScopes = typeof GetAtsRolesParameterScopes.infer;

export const GetAtsRolesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsRolesPositiveResponse)();
export type GetAtsRolesPositiveResponse = typeof GetAtsRolesPositiveResponse.infer;

export const GetAtsOffersParameterCursor = /* @__PURE__ */ (() => __schemas.GetAtsOffersParameterCursor)();
export type GetAtsOffersParameterCursor = typeof GetAtsOffersParameterCursor.infer;

export const GetAtsOffersParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAtsOffersParameterPageSize)();
export type GetAtsOffersParameterPageSize = typeof GetAtsOffersParameterPageSize.infer;

export const GetAtsOffersParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsOffersParameterUpdatedAfter)();
export type GetAtsOffersParameterUpdatedAfter = typeof GetAtsOffersParameterUpdatedAfter.infer;

export const GetAtsOffersParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetAtsOffersParameterIncludeDeleted)();
export type GetAtsOffersParameterIncludeDeleted = typeof GetAtsOffersParameterIncludeDeleted.infer;

export const GetAtsOffersParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetAtsOffersParameterIgnoreUnsupportedFilters)();
export type GetAtsOffersParameterIgnoreUnsupportedFilters = typeof GetAtsOffersParameterIgnoreUnsupportedFilters.infer;

export const GetAtsOffersParameterIds = /* @__PURE__ */ (() => __schemas.GetAtsOffersParameterIds)();
export type GetAtsOffersParameterIds = typeof GetAtsOffersParameterIds.infer;

export const GetAtsOffersParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsOffersParameterRemoteIds)();
export type GetAtsOffersParameterRemoteIds = typeof GetAtsOffersParameterRemoteIds.infer;

export const GetAtsOffersPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsOffersPositiveResponse)();
export type GetAtsOffersPositiveResponse = typeof GetAtsOffersPositiveResponse.infer;

export const GetAtsRejectionReasonsParameterCursor = /* @__PURE__ */ (() => __schemas.GetAtsRejectionReasonsParameterCursor)();
export type GetAtsRejectionReasonsParameterCursor = typeof GetAtsRejectionReasonsParameterCursor.infer;

export const GetAtsRejectionReasonsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAtsRejectionReasonsParameterPageSize)();
export type GetAtsRejectionReasonsParameterPageSize = typeof GetAtsRejectionReasonsParameterPageSize.infer;

export const GetAtsRejectionReasonsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsRejectionReasonsParameterUpdatedAfter)();
export type GetAtsRejectionReasonsParameterUpdatedAfter = typeof GetAtsRejectionReasonsParameterUpdatedAfter.infer;

export const GetAtsRejectionReasonsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetAtsRejectionReasonsParameterIncludeDeleted)();
export type GetAtsRejectionReasonsParameterIncludeDeleted = typeof GetAtsRejectionReasonsParameterIncludeDeleted.infer;

export const GetAtsRejectionReasonsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetAtsRejectionReasonsParameterIgnoreUnsupportedFilters)();
export type GetAtsRejectionReasonsParameterIgnoreUnsupportedFilters = typeof GetAtsRejectionReasonsParameterIgnoreUnsupportedFilters.infer;

export const GetAtsRejectionReasonsParameterIds = /* @__PURE__ */ (() => __schemas.GetAtsRejectionReasonsParameterIds)();
export type GetAtsRejectionReasonsParameterIds = typeof GetAtsRejectionReasonsParameterIds.infer;

export const GetAtsRejectionReasonsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsRejectionReasonsParameterRemoteIds)();
export type GetAtsRejectionReasonsParameterRemoteIds = typeof GetAtsRejectionReasonsParameterRemoteIds.infer;

export const GetAtsRejectionReasonsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsRejectionReasonsPositiveResponse)();
export type GetAtsRejectionReasonsPositiveResponse = typeof GetAtsRejectionReasonsPositiveResponse.infer;

export const GetAtsInterviewsParameterCursor = /* @__PURE__ */ (() => __schemas.GetAtsInterviewsParameterCursor)();
export type GetAtsInterviewsParameterCursor = typeof GetAtsInterviewsParameterCursor.infer;

export const GetAtsInterviewsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAtsInterviewsParameterPageSize)();
export type GetAtsInterviewsParameterPageSize = typeof GetAtsInterviewsParameterPageSize.infer;

export const GetAtsInterviewsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetAtsInterviewsParameterUpdatedAfter)();
export type GetAtsInterviewsParameterUpdatedAfter = typeof GetAtsInterviewsParameterUpdatedAfter.infer;

export const GetAtsInterviewsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetAtsInterviewsParameterIncludeDeleted)();
export type GetAtsInterviewsParameterIncludeDeleted = typeof GetAtsInterviewsParameterIncludeDeleted.infer;

export const GetAtsInterviewsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetAtsInterviewsParameterIgnoreUnsupportedFilters)();
export type GetAtsInterviewsParameterIgnoreUnsupportedFilters = typeof GetAtsInterviewsParameterIgnoreUnsupportedFilters.infer;

export const GetAtsInterviewsParameterIds = /* @__PURE__ */ (() => __schemas.GetAtsInterviewsParameterIds)();
export type GetAtsInterviewsParameterIds = typeof GetAtsInterviewsParameterIds.infer;

export const GetAtsInterviewsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAtsInterviewsParameterRemoteIds)();
export type GetAtsInterviewsParameterRemoteIds = typeof GetAtsInterviewsParameterRemoteIds.infer;

export const GetAtsInterviewsParameterJobIds = /* @__PURE__ */ (() => __schemas.GetAtsInterviewsParameterJobIds)();
export type GetAtsInterviewsParameterJobIds = typeof GetAtsInterviewsParameterJobIds.infer;

export const GetAtsInterviewsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsInterviewsPositiveResponse)();
export type GetAtsInterviewsPositiveResponse = typeof GetAtsInterviewsPositiveResponse.infer;

export const GetAtsActionsAtsCreateCandidatePositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsActionsAtsCreateCandidatePositiveResponse)();
export type GetAtsActionsAtsCreateCandidatePositiveResponse = typeof GetAtsActionsAtsCreateCandidatePositiveResponse.infer;

export const GetAtsActionsAtsCreateApplicationPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsActionsAtsCreateApplicationPositiveResponse)();
export type GetAtsActionsAtsCreateApplicationPositiveResponse = typeof GetAtsActionsAtsCreateApplicationPositiveResponse.infer;

export const GetAtsActionsAtsAddApplicationAttachmentPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsActionsAtsAddApplicationAttachmentPositiveResponse)();
export type GetAtsActionsAtsAddApplicationAttachmentPositiveResponse = typeof GetAtsActionsAtsAddApplicationAttachmentPositiveResponse.infer;

export const GetAtsActionsAtsAddCandidateAttachmentPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAtsActionsAtsAddCandidateAttachmentPositiveResponse)();
export type GetAtsActionsAtsAddCandidateAttachmentPositiveResponse = typeof GetAtsActionsAtsAddCandidateAttachmentPositiveResponse.infer;

export const PostAtsImportTrackedApplicationPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsImportTrackedApplicationPositiveResponse)();
export type PostAtsImportTrackedApplicationPositiveResponse = typeof PostAtsImportTrackedApplicationPositiveResponse.infer;

export const PostAtsImportTrackedApplicationRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsImportTrackedApplicationRequestBody)();
export type PostAtsImportTrackedApplicationRequestBody = typeof PostAtsImportTrackedApplicationRequestBody.infer;

export const PostAtsCustomAvionteSyncedJobsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAtsCustomAvionteSyncedJobsPositiveResponse)();
export type PostAtsCustomAvionteSyncedJobsPositiveResponse = typeof PostAtsCustomAvionteSyncedJobsPositiveResponse.infer;

export const PostAtsCustomAvionteSyncedJobsRequestBody = /* @__PURE__ */ (() => __schemas.PostAtsCustomAvionteSyncedJobsRequestBody)();
export type PostAtsCustomAvionteSyncedJobsRequestBody = typeof PostAtsCustomAvionteSyncedJobsRequestBody.infer;

export const DeleteAtsCustomAvionteSyncedJobsJobRemoteIdParameterJobRemoteId = /* @__PURE__ */ (() => __schemas.DeleteAtsCustomAvionteSyncedJobsJobRemoteIdParameterJobRemoteId)();
export type DeleteAtsCustomAvionteSyncedJobsJobRemoteIdParameterJobRemoteId = typeof DeleteAtsCustomAvionteSyncedJobsJobRemoteIdParameterJobRemoteId.infer;

export const DeleteAtsCustomAvionteSyncedJobsJobRemoteIdPositiveResponse = /* @__PURE__ */ (() => __schemas.DeleteAtsCustomAvionteSyncedJobsJobRemoteIdPositiveResponse)();
export type DeleteAtsCustomAvionteSyncedJobsJobRemoteIdPositiveResponse = typeof DeleteAtsCustomAvionteSyncedJobsJobRemoteIdPositiveResponse.infer;

export const DeleteAtsCustomAvionteSyncedJobsJobRemoteIdRequestBody = /* @__PURE__ */ (() => __schemas.DeleteAtsCustomAvionteSyncedJobsJobRemoteIdRequestBody)();
export type DeleteAtsCustomAvionteSyncedJobsJobRemoteIdRequestBody = typeof DeleteAtsCustomAvionteSyncedJobsJobRemoteIdRequestBody.infer;

export const GetAssessmentPackagesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAssessmentPackagesPositiveResponse)();
export type GetAssessmentPackagesPositiveResponse = typeof GetAssessmentPackagesPositiveResponse.infer;

export const PutAssessmentPackagesPositiveResponse = /* @__PURE__ */ (() => __schemas.PutAssessmentPackagesPositiveResponse)();
export type PutAssessmentPackagesPositiveResponse = typeof PutAssessmentPackagesPositiveResponse.infer;

export const PutAssessmentPackagesRequestBody = /* @__PURE__ */ (() => __schemas.PutAssessmentPackagesRequestBody)();
export type PutAssessmentPackagesRequestBody = typeof PutAssessmentPackagesRequestBody.infer;

export const GetAssessmentOrdersParameterCursor = /* @__PURE__ */ (() => __schemas.GetAssessmentOrdersParameterCursor)();
export type GetAssessmentOrdersParameterCursor = typeof GetAssessmentOrdersParameterCursor.infer;

export const GetAssessmentOrdersParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAssessmentOrdersParameterPageSize)();
export type GetAssessmentOrdersParameterPageSize = typeof GetAssessmentOrdersParameterPageSize.infer;

export const GetAssessmentOrdersParameterIds = /* @__PURE__ */ (() => __schemas.GetAssessmentOrdersParameterIds)();
export type GetAssessmentOrdersParameterIds = typeof GetAssessmentOrdersParameterIds.infer;

export const GetAssessmentOrdersParameterStatuses = /* @__PURE__ */ (() => __schemas.GetAssessmentOrdersParameterStatuses)();
export type GetAssessmentOrdersParameterStatuses = typeof GetAssessmentOrdersParameterStatuses.infer;

export const GetAssessmentOrdersParameterCreatedAfter = /* @__PURE__ */ (() => __schemas.GetAssessmentOrdersParameterCreatedAfter)();
export type GetAssessmentOrdersParameterCreatedAfter = typeof GetAssessmentOrdersParameterCreatedAfter.infer;

export const GetAssessmentOrdersPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAssessmentOrdersPositiveResponse)();
export type GetAssessmentOrdersPositiveResponse = typeof GetAssessmentOrdersPositiveResponse.infer;

export const GetAssessmentOrdersOpenParameterCursor = /* @__PURE__ */ (() => __schemas.GetAssessmentOrdersOpenParameterCursor)();
export type GetAssessmentOrdersOpenParameterCursor = typeof GetAssessmentOrdersOpenParameterCursor.infer;

export const GetAssessmentOrdersOpenParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAssessmentOrdersOpenParameterPageSize)();
export type GetAssessmentOrdersOpenParameterPageSize = typeof GetAssessmentOrdersOpenParameterPageSize.infer;

export const GetAssessmentOrdersOpenPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAssessmentOrdersOpenPositiveResponse)();
export type GetAssessmentOrdersOpenPositiveResponse = typeof GetAssessmentOrdersOpenPositiveResponse.infer;

export const PutAssessmentOrdersAssessmentOrderIdResultParameterAssessmentOrderId = /* @__PURE__ */ (() => __schemas.PutAssessmentOrdersAssessmentOrderIdResultParameterAssessmentOrderId)();
export type PutAssessmentOrdersAssessmentOrderIdResultParameterAssessmentOrderId = typeof PutAssessmentOrdersAssessmentOrderIdResultParameterAssessmentOrderId.infer;

export const PutAssessmentOrdersAssessmentOrderIdResultPositiveResponse = /* @__PURE__ */ (() => __schemas.PutAssessmentOrdersAssessmentOrderIdResultPositiveResponse)();
export type PutAssessmentOrdersAssessmentOrderIdResultPositiveResponse = typeof PutAssessmentOrdersAssessmentOrderIdResultPositiveResponse.infer;

export const PutAssessmentOrdersAssessmentOrderIdResultRequestBody = /* @__PURE__ */ (() => __schemas.PutAssessmentOrdersAssessmentOrderIdResultRequestBody)();
export type PutAssessmentOrdersAssessmentOrderIdResultRequestBody = typeof PutAssessmentOrdersAssessmentOrderIdResultRequestBody.infer;

export const GetLmsUsersParameterCursor = /* @__PURE__ */ (() => __schemas.GetLmsUsersParameterCursor)();
export type GetLmsUsersParameterCursor = typeof GetLmsUsersParameterCursor.infer;

export const GetLmsUsersParameterPageSize = /* @__PURE__ */ (() => __schemas.GetLmsUsersParameterPageSize)();
export type GetLmsUsersParameterPageSize = typeof GetLmsUsersParameterPageSize.infer;

export const GetLmsUsersParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetLmsUsersParameterUpdatedAfter)();
export type GetLmsUsersParameterUpdatedAfter = typeof GetLmsUsersParameterUpdatedAfter.infer;

export const GetLmsUsersParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetLmsUsersParameterIncludeDeleted)();
export type GetLmsUsersParameterIncludeDeleted = typeof GetLmsUsersParameterIncludeDeleted.infer;

export const GetLmsUsersParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetLmsUsersParameterIgnoreUnsupportedFilters)();
export type GetLmsUsersParameterIgnoreUnsupportedFilters = typeof GetLmsUsersParameterIgnoreUnsupportedFilters.infer;

export const GetLmsUsersParameterIds = /* @__PURE__ */ (() => __schemas.GetLmsUsersParameterIds)();
export type GetLmsUsersParameterIds = typeof GetLmsUsersParameterIds.infer;

export const GetLmsUsersParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetLmsUsersParameterRemoteIds)();
export type GetLmsUsersParameterRemoteIds = typeof GetLmsUsersParameterRemoteIds.infer;

export const GetLmsUsersParameterWorkEmails = /* @__PURE__ */ (() => __schemas.GetLmsUsersParameterWorkEmails)();
export type GetLmsUsersParameterWorkEmails = typeof GetLmsUsersParameterWorkEmails.infer;

export const GetLmsUsersPositiveResponse = /* @__PURE__ */ (() => __schemas.GetLmsUsersPositiveResponse)();
export type GetLmsUsersPositiveResponse = typeof GetLmsUsersPositiveResponse.infer;

export const GetLmsCourseProgressionsParameterCursor = /* @__PURE__ */ (() => __schemas.GetLmsCourseProgressionsParameterCursor)();
export type GetLmsCourseProgressionsParameterCursor = typeof GetLmsCourseProgressionsParameterCursor.infer;

export const GetLmsCourseProgressionsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetLmsCourseProgressionsParameterPageSize)();
export type GetLmsCourseProgressionsParameterPageSize = typeof GetLmsCourseProgressionsParameterPageSize.infer;

export const GetLmsCourseProgressionsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetLmsCourseProgressionsParameterUpdatedAfter)();
export type GetLmsCourseProgressionsParameterUpdatedAfter = typeof GetLmsCourseProgressionsParameterUpdatedAfter.infer;

export const GetLmsCourseProgressionsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetLmsCourseProgressionsParameterIncludeDeleted)();
export type GetLmsCourseProgressionsParameterIncludeDeleted = typeof GetLmsCourseProgressionsParameterIncludeDeleted.infer;

export const GetLmsCourseProgressionsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetLmsCourseProgressionsParameterIgnoreUnsupportedFilters)();
export type GetLmsCourseProgressionsParameterIgnoreUnsupportedFilters = typeof GetLmsCourseProgressionsParameterIgnoreUnsupportedFilters.infer;

export const GetLmsCourseProgressionsParameterIds = /* @__PURE__ */ (() => __schemas.GetLmsCourseProgressionsParameterIds)();
export type GetLmsCourseProgressionsParameterIds = typeof GetLmsCourseProgressionsParameterIds.infer;

export const GetLmsCourseProgressionsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetLmsCourseProgressionsParameterRemoteIds)();
export type GetLmsCourseProgressionsParameterRemoteIds = typeof GetLmsCourseProgressionsParameterRemoteIds.infer;

export const GetLmsCourseProgressionsParameterUserIds = /* @__PURE__ */ (() => __schemas.GetLmsCourseProgressionsParameterUserIds)();
export type GetLmsCourseProgressionsParameterUserIds = typeof GetLmsCourseProgressionsParameterUserIds.infer;

export const GetLmsCourseProgressionsParameterCourseIds = /* @__PURE__ */ (() => __schemas.GetLmsCourseProgressionsParameterCourseIds)();
export type GetLmsCourseProgressionsParameterCourseIds = typeof GetLmsCourseProgressionsParameterCourseIds.infer;

export const GetLmsCourseProgressionsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetLmsCourseProgressionsPositiveResponse)();
export type GetLmsCourseProgressionsPositiveResponse = typeof GetLmsCourseProgressionsPositiveResponse.infer;

export const PostLmsCourseProgressionsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostLmsCourseProgressionsPositiveResponse)();
export type PostLmsCourseProgressionsPositiveResponse = typeof PostLmsCourseProgressionsPositiveResponse.infer;

export const PostLmsCourseProgressionsRequestBody = /* @__PURE__ */ (() => __schemas.PostLmsCourseProgressionsRequestBody)();
export type PostLmsCourseProgressionsRequestBody = typeof PostLmsCourseProgressionsRequestBody.infer;

export const PostLmsCourseProgressionsCourseProgressionIdCompleteParameterCourseProgressionId = /* @__PURE__ */ (() => __schemas.PostLmsCourseProgressionsCourseProgressionIdCompleteParameterCourseProgressionId)();
export type PostLmsCourseProgressionsCourseProgressionIdCompleteParameterCourseProgressionId = typeof PostLmsCourseProgressionsCourseProgressionIdCompleteParameterCourseProgressionId.infer;

export const PostLmsCourseProgressionsCourseProgressionIdCompletePositiveResponse = /* @__PURE__ */ (() => __schemas.PostLmsCourseProgressionsCourseProgressionIdCompletePositiveResponse)();
export type PostLmsCourseProgressionsCourseProgressionIdCompletePositiveResponse = typeof PostLmsCourseProgressionsCourseProgressionIdCompletePositiveResponse.infer;

export const PostLmsCourseProgressionsCourseProgressionIdCompleteRequestBody = /* @__PURE__ */ (() => __schemas.PostLmsCourseProgressionsCourseProgressionIdCompleteRequestBody)();
export type PostLmsCourseProgressionsCourseProgressionIdCompleteRequestBody = typeof PostLmsCourseProgressionsCourseProgressionIdCompleteRequestBody.infer;

export const GetLmsCoursesParameterCursor = /* @__PURE__ */ (() => __schemas.GetLmsCoursesParameterCursor)();
export type GetLmsCoursesParameterCursor = typeof GetLmsCoursesParameterCursor.infer;

export const GetLmsCoursesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetLmsCoursesParameterPageSize)();
export type GetLmsCoursesParameterPageSize = typeof GetLmsCoursesParameterPageSize.infer;

export const GetLmsCoursesParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetLmsCoursesParameterUpdatedAfter)();
export type GetLmsCoursesParameterUpdatedAfter = typeof GetLmsCoursesParameterUpdatedAfter.infer;

export const GetLmsCoursesParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetLmsCoursesParameterIncludeDeleted)();
export type GetLmsCoursesParameterIncludeDeleted = typeof GetLmsCoursesParameterIncludeDeleted.infer;

export const GetLmsCoursesParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetLmsCoursesParameterIgnoreUnsupportedFilters)();
export type GetLmsCoursesParameterIgnoreUnsupportedFilters = typeof GetLmsCoursesParameterIgnoreUnsupportedFilters.infer;

export const GetLmsCoursesParameterIds = /* @__PURE__ */ (() => __schemas.GetLmsCoursesParameterIds)();
export type GetLmsCoursesParameterIds = typeof GetLmsCoursesParameterIds.infer;

export const GetLmsCoursesParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetLmsCoursesParameterRemoteIds)();
export type GetLmsCoursesParameterRemoteIds = typeof GetLmsCoursesParameterRemoteIds.infer;

export const GetLmsCoursesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetLmsCoursesPositiveResponse)();
export type GetLmsCoursesPositiveResponse = typeof GetLmsCoursesPositiveResponse.infer;

export const PostLmsCoursesBulkPositiveResponse = /* @__PURE__ */ (() => __schemas.PostLmsCoursesBulkPositiveResponse)();
export type PostLmsCoursesBulkPositiveResponse = typeof PostLmsCoursesBulkPositiveResponse.infer;

export const PostLmsCoursesBulkRequestBody = /* @__PURE__ */ (() => __schemas.PostLmsCoursesBulkRequestBody)();
export type PostLmsCoursesBulkRequestBody = typeof PostLmsCoursesBulkRequestBody.infer;

export const GetLmsCoursesBulkTaskIdParameterTaskId = /* @__PURE__ */ (() => __schemas.GetLmsCoursesBulkTaskIdParameterTaskId)();
export type GetLmsCoursesBulkTaskIdParameterTaskId = typeof GetLmsCoursesBulkTaskIdParameterTaskId.infer;

export const GetLmsCoursesBulkTaskIdPositiveResponse = /* @__PURE__ */ (() => __schemas.GetLmsCoursesBulkTaskIdPositiveResponse)();
export type GetLmsCoursesBulkTaskIdPositiveResponse = typeof GetLmsCoursesBulkTaskIdPositiveResponse.infer;

export const PostLmsCoursesCourseIdDeactivateParameterCourseId = /* @__PURE__ */ (() => __schemas.PostLmsCoursesCourseIdDeactivateParameterCourseId)();
export type PostLmsCoursesCourseIdDeactivateParameterCourseId = typeof PostLmsCoursesCourseIdDeactivateParameterCourseId.infer;

export const PostLmsCoursesCourseIdDeactivatePositiveResponse = /* @__PURE__ */ (() => __schemas.PostLmsCoursesCourseIdDeactivatePositiveResponse)();
export type PostLmsCoursesCourseIdDeactivatePositiveResponse = typeof PostLmsCoursesCourseIdDeactivatePositiveResponse.infer;

export const PostLmsCoursesCourseIdDeactivateRequestBody = /* @__PURE__ */ (() => __schemas.PostLmsCoursesCourseIdDeactivateRequestBody)();
export type PostLmsCoursesCourseIdDeactivateRequestBody = typeof PostLmsCoursesCourseIdDeactivateRequestBody.infer;

export const GetLmsSkillsParameterCursor = /* @__PURE__ */ (() => __schemas.GetLmsSkillsParameterCursor)();
export type GetLmsSkillsParameterCursor = typeof GetLmsSkillsParameterCursor.infer;

export const GetLmsSkillsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetLmsSkillsParameterPageSize)();
export type GetLmsSkillsParameterPageSize = typeof GetLmsSkillsParameterPageSize.infer;

export const GetLmsSkillsParameterUpdatedAfter = /* @__PURE__ */ (() => __schemas.GetLmsSkillsParameterUpdatedAfter)();
export type GetLmsSkillsParameterUpdatedAfter = typeof GetLmsSkillsParameterUpdatedAfter.infer;

export const GetLmsSkillsParameterIncludeDeleted = /* @__PURE__ */ (() => __schemas.GetLmsSkillsParameterIncludeDeleted)();
export type GetLmsSkillsParameterIncludeDeleted = typeof GetLmsSkillsParameterIncludeDeleted.infer;

export const GetLmsSkillsParameterIgnoreUnsupportedFilters = /* @__PURE__ */ (() => __schemas.GetLmsSkillsParameterIgnoreUnsupportedFilters)();
export type GetLmsSkillsParameterIgnoreUnsupportedFilters = typeof GetLmsSkillsParameterIgnoreUnsupportedFilters.infer;

export const GetLmsSkillsParameterIds = /* @__PURE__ */ (() => __schemas.GetLmsSkillsParameterIds)();
export type GetLmsSkillsParameterIds = typeof GetLmsSkillsParameterIds.infer;

export const GetLmsSkillsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetLmsSkillsParameterRemoteIds)();
export type GetLmsSkillsParameterRemoteIds = typeof GetLmsSkillsParameterRemoteIds.infer;

export const GetLmsSkillsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetLmsSkillsPositiveResponse)();
export type GetLmsSkillsPositiveResponse = typeof GetLmsSkillsPositiveResponse.infer;

export const PostAiApplyCareerSitesPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAiApplyCareerSitesPositiveResponse)();
export type PostAiApplyCareerSitesPositiveResponse = typeof PostAiApplyCareerSitesPositiveResponse.infer;

export const PostAiApplyCareerSitesRequestBody = /* @__PURE__ */ (() => __schemas.PostAiApplyCareerSitesRequestBody)();
export type PostAiApplyCareerSitesRequestBody = typeof PostAiApplyCareerSitesRequestBody.infer;

export const GetAiApplyCareerSitesParameterCursor = /* @__PURE__ */ (() => __schemas.GetAiApplyCareerSitesParameterCursor)();
export type GetAiApplyCareerSitesParameterCursor = typeof GetAiApplyCareerSitesParameterCursor.infer;

export const GetAiApplyCareerSitesParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAiApplyCareerSitesParameterPageSize)();
export type GetAiApplyCareerSitesParameterPageSize = typeof GetAiApplyCareerSitesParameterPageSize.infer;

export const GetAiApplyCareerSitesParameterIds = /* @__PURE__ */ (() => __schemas.GetAiApplyCareerSitesParameterIds)();
export type GetAiApplyCareerSitesParameterIds = typeof GetAiApplyCareerSitesParameterIds.infer;

export const GetAiApplyCareerSitesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAiApplyCareerSitesPositiveResponse)();
export type GetAiApplyCareerSitesPositiveResponse = typeof GetAiApplyCareerSitesPositiveResponse.infer;

export const GetAiApplyPostingsParameterCursor = /* @__PURE__ */ (() => __schemas.GetAiApplyPostingsParameterCursor)();
export type GetAiApplyPostingsParameterCursor = typeof GetAiApplyPostingsParameterCursor.infer;

export const GetAiApplyPostingsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAiApplyPostingsParameterPageSize)();
export type GetAiApplyPostingsParameterPageSize = typeof GetAiApplyPostingsParameterPageSize.infer;

export const GetAiApplyPostingsParameterIds = /* @__PURE__ */ (() => __schemas.GetAiApplyPostingsParameterIds)();
export type GetAiApplyPostingsParameterIds = typeof GetAiApplyPostingsParameterIds.infer;

export const GetAiApplyPostingsParameterCareerSiteIds = /* @__PURE__ */ (() => __schemas.GetAiApplyPostingsParameterCareerSiteIds)();
export type GetAiApplyPostingsParameterCareerSiteIds = typeof GetAiApplyPostingsParameterCareerSiteIds.infer;

export const GetAiApplyPostingsParameterJobCodes = /* @__PURE__ */ (() => __schemas.GetAiApplyPostingsParameterJobCodes)();
export type GetAiApplyPostingsParameterJobCodes = typeof GetAiApplyPostingsParameterJobCodes.infer;

export const GetAiApplyPostingsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAiApplyPostingsPositiveResponse)();
export type GetAiApplyPostingsPositiveResponse = typeof GetAiApplyPostingsPositiveResponse.infer;

export const PostAiApplyPostingsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAiApplyPostingsPositiveResponse)();
export type PostAiApplyPostingsPositiveResponse = typeof PostAiApplyPostingsPositiveResponse.infer;

export const PostAiApplyPostingsRequestBody = /* @__PURE__ */ (() => __schemas.PostAiApplyPostingsRequestBody)();
export type PostAiApplyPostingsRequestBody = typeof PostAiApplyPostingsRequestBody.infer;

export const PostAiApplyPostingsPostingIdInquireParameterPostingId = /* @__PURE__ */ (() => __schemas.PostAiApplyPostingsPostingIdInquireParameterPostingId)();
export type PostAiApplyPostingsPostingIdInquireParameterPostingId = typeof PostAiApplyPostingsPostingIdInquireParameterPostingId.infer;

export const PostAiApplyPostingsPostingIdInquirePositiveResponse = /* @__PURE__ */ (() => __schemas.PostAiApplyPostingsPostingIdInquirePositiveResponse)();
export type PostAiApplyPostingsPostingIdInquirePositiveResponse = typeof PostAiApplyPostingsPostingIdInquirePositiveResponse.infer;

export const PostAiApplyPostingsPostingIdInquireRequestBody = /* @__PURE__ */ (() => __schemas.PostAiApplyPostingsPostingIdInquireRequestBody)();
export type PostAiApplyPostingsPostingIdInquireRequestBody = typeof PostAiApplyPostingsPostingIdInquireRequestBody.infer;

export const PostAiApplyApplyPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAiApplyApplyPositiveResponse)();
export type PostAiApplyApplyPositiveResponse = typeof PostAiApplyApplyPositiveResponse.infer;

export const PostAiApplyApplyRequestBody = /* @__PURE__ */ (() => __schemas.PostAiApplyApplyRequestBody)();
export type PostAiApplyApplyRequestBody = typeof PostAiApplyApplyRequestBody.infer;

export const GetAiApplyApplicationsParameterCursor = /* @__PURE__ */ (() => __schemas.GetAiApplyApplicationsParameterCursor)();
export type GetAiApplyApplicationsParameterCursor = typeof GetAiApplyApplicationsParameterCursor.infer;

export const GetAiApplyApplicationsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAiApplyApplicationsParameterPageSize)();
export type GetAiApplyApplicationsParameterPageSize = typeof GetAiApplyApplicationsParameterPageSize.infer;

export const GetAiApplyApplicationsParameterIds = /* @__PURE__ */ (() => __schemas.GetAiApplyApplicationsParameterIds)();
export type GetAiApplyApplicationsParameterIds = typeof GetAiApplyApplicationsParameterIds.infer;

export const GetAiApplyApplicationsParameterJobPostingIds = /* @__PURE__ */ (() => __schemas.GetAiApplyApplicationsParameterJobPostingIds)();
export type GetAiApplyApplicationsParameterJobPostingIds = typeof GetAiApplyApplicationsParameterJobPostingIds.infer;

export const GetAiApplyApplicationsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAiApplyApplicationsPositiveResponse)();
export type GetAiApplyApplicationsPositiveResponse = typeof GetAiApplyApplicationsPositiveResponse.infer;

export const GetAiApplyUnifiedApiJobsParameterCursor = /* @__PURE__ */ (() => __schemas.GetAiApplyUnifiedApiJobsParameterCursor)();
export type GetAiApplyUnifiedApiJobsParameterCursor = typeof GetAiApplyUnifiedApiJobsParameterCursor.infer;

export const GetAiApplyUnifiedApiJobsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAiApplyUnifiedApiJobsParameterPageSize)();
export type GetAiApplyUnifiedApiJobsParameterPageSize = typeof GetAiApplyUnifiedApiJobsParameterPageSize.infer;

export const GetAiApplyUnifiedApiJobsParameterIds = /* @__PURE__ */ (() => __schemas.GetAiApplyUnifiedApiJobsParameterIds)();
export type GetAiApplyUnifiedApiJobsParameterIds = typeof GetAiApplyUnifiedApiJobsParameterIds.infer;

export const GetAiApplyUnifiedApiJobsParameterRemoteIds = /* @__PURE__ */ (() => __schemas.GetAiApplyUnifiedApiJobsParameterRemoteIds)();
export type GetAiApplyUnifiedApiJobsParameterRemoteIds = typeof GetAiApplyUnifiedApiJobsParameterRemoteIds.infer;

export const GetAiApplyUnifiedApiJobsParameterJobCodes = /* @__PURE__ */ (() => __schemas.GetAiApplyUnifiedApiJobsParameterJobCodes)();
export type GetAiApplyUnifiedApiJobsParameterJobCodes = typeof GetAiApplyUnifiedApiJobsParameterJobCodes.infer;

export const GetAiApplyUnifiedApiJobsParameterCareerSiteIds = /* @__PURE__ */ (() => __schemas.GetAiApplyUnifiedApiJobsParameterCareerSiteIds)();
export type GetAiApplyUnifiedApiJobsParameterCareerSiteIds = typeof GetAiApplyUnifiedApiJobsParameterCareerSiteIds.infer;

export const GetAiApplyUnifiedApiJobsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAiApplyUnifiedApiJobsPositiveResponse)();
export type GetAiApplyUnifiedApiJobsPositiveResponse = typeof GetAiApplyUnifiedApiJobsPositiveResponse.infer;

export const PostAiApplyUnifiedApiJobsJobIdApplicationsParameterJobId = /* @__PURE__ */ (() => __schemas.PostAiApplyUnifiedApiJobsJobIdApplicationsParameterJobId)();
export type PostAiApplyUnifiedApiJobsJobIdApplicationsParameterJobId = typeof PostAiApplyUnifiedApiJobsJobIdApplicationsParameterJobId.infer;

export const PostAiApplyUnifiedApiJobsJobIdApplicationsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAiApplyUnifiedApiJobsJobIdApplicationsPositiveResponse)();
export type PostAiApplyUnifiedApiJobsJobIdApplicationsPositiveResponse = typeof PostAiApplyUnifiedApiJobsJobIdApplicationsPositiveResponse.infer;

export const PostAiApplyUnifiedApiJobsJobIdApplicationsRequestBody = /* @__PURE__ */ (() => __schemas.PostAiApplyUnifiedApiJobsJobIdApplicationsRequestBody)();
export type PostAiApplyUnifiedApiJobsJobIdApplicationsRequestBody = typeof PostAiApplyUnifiedApiJobsJobIdApplicationsRequestBody.infer;

export const GetAiApplyJobFeedsParameterCursor = /* @__PURE__ */ (() => __schemas.GetAiApplyJobFeedsParameterCursor)();
export type GetAiApplyJobFeedsParameterCursor = typeof GetAiApplyJobFeedsParameterCursor.infer;

export const GetAiApplyJobFeedsParameterPageSize = /* @__PURE__ */ (() => __schemas.GetAiApplyJobFeedsParameterPageSize)();
export type GetAiApplyJobFeedsParameterPageSize = typeof GetAiApplyJobFeedsParameterPageSize.infer;

export const GetAiApplyJobFeedsParameterIds = /* @__PURE__ */ (() => __schemas.GetAiApplyJobFeedsParameterIds)();
export type GetAiApplyJobFeedsParameterIds = typeof GetAiApplyJobFeedsParameterIds.infer;

export const GetAiApplyJobFeedsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetAiApplyJobFeedsPositiveResponse)();
export type GetAiApplyJobFeedsPositiveResponse = typeof GetAiApplyJobFeedsPositiveResponse.infer;

export const PostAiApplyJobFeedsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostAiApplyJobFeedsPositiveResponse)();
export type PostAiApplyJobFeedsPositiveResponse = typeof PostAiApplyJobFeedsPositiveResponse.infer;

export const PostAiApplyJobFeedsRequestBody = /* @__PURE__ */ (() => __schemas.PostAiApplyJobFeedsRequestBody)();
export type PostAiApplyJobFeedsRequestBody = typeof PostAiApplyJobFeedsRequestBody.infer;

export const PostConnectCreateLinkPositiveResponse = /* @__PURE__ */ (() => __schemas.PostConnectCreateLinkPositiveResponse)();
export type PostConnectCreateLinkPositiveResponse = typeof PostConnectCreateLinkPositiveResponse.infer;

export const PostConnectCreateLinkRequestBody = /* @__PURE__ */ (() => __schemas.PostConnectCreateLinkRequestBody)();
export type PostConnectCreateLinkRequestBody = typeof PostConnectCreateLinkRequestBody.infer;

export const GetConnectIntegrationByTokenTokenParameterToken = /* @__PURE__ */ (() => __schemas.GetConnectIntegrationByTokenTokenParameterToken)();
export type GetConnectIntegrationByTokenTokenParameterToken = typeof GetConnectIntegrationByTokenTokenParameterToken.infer;

export const GetConnectIntegrationByTokenTokenPositiveResponse = /* @__PURE__ */ (() => __schemas.GetConnectIntegrationByTokenTokenPositiveResponse)();
export type GetConnectIntegrationByTokenTokenPositiveResponse = typeof GetConnectIntegrationByTokenTokenPositiveResponse.infer;

export const PostConnectActivateIntegrationPositiveResponse = /* @__PURE__ */ (() => __schemas.PostConnectActivateIntegrationPositiveResponse)();
export type PostConnectActivateIntegrationPositiveResponse = typeof PostConnectActivateIntegrationPositiveResponse.infer;

export const PostConnectActivateIntegrationRequestBody = /* @__PURE__ */ (() => __schemas.PostConnectActivateIntegrationRequestBody)();
export type PostConnectActivateIntegrationRequestBody = typeof PostConnectActivateIntegrationRequestBody.infer;

export const GetCustomDatevSystemInformationPositiveResponse = /* @__PURE__ */ (() => __schemas.GetCustomDatevSystemInformationPositiveResponse)();
export type GetCustomDatevSystemInformationPositiveResponse = typeof GetCustomDatevSystemInformationPositiveResponse.infer;

export const PostCustomDatevPassthroughPositiveResponse = /* @__PURE__ */ (() => __schemas.PostCustomDatevPassthroughPositiveResponse)();
export type PostCustomDatevPassthroughPositiveResponse = typeof PostCustomDatevPassthroughPositiveResponse.infer;

export const PostCustomDatevPassthroughRequestBody = /* @__PURE__ */ (() => __schemas.PostCustomDatevPassthroughRequestBody)();
export type PostCustomDatevPassthroughRequestBody = typeof PostCustomDatevPassthroughRequestBody.infer;

export const GetCustomDatevCheckEauPermissionPositiveResponse = /* @__PURE__ */ (() => __schemas.GetCustomDatevCheckEauPermissionPositiveResponse)();
export type GetCustomDatevCheckEauPermissionPositiveResponse = typeof GetCustomDatevCheckEauPermissionPositiveResponse.infer;

export const GetCustomDatevEauRequestsEauIdParameterEauId = /* @__PURE__ */ (() => __schemas.GetCustomDatevEauRequestsEauIdParameterEauId)();
export type GetCustomDatevEauRequestsEauIdParameterEauId = typeof GetCustomDatevEauRequestsEauIdParameterEauId.infer;

export const GetCustomDatevEauRequestsEauIdPositiveResponse = /* @__PURE__ */ (() => __schemas.GetCustomDatevEauRequestsEauIdPositiveResponse)();
export type GetCustomDatevEauRequestsEauIdPositiveResponse = typeof GetCustomDatevEauRequestsEauIdPositiveResponse.infer;

export const GetCustomDatevCheckDocumentPermissionPositiveResponse = /* @__PURE__ */ (() => __schemas.GetCustomDatevCheckDocumentPermissionPositiveResponse)();
export type GetCustomDatevCheckDocumentPermissionPositiveResponse = typeof GetCustomDatevCheckDocumentPermissionPositiveResponse.infer;

export const GetCustomDatevAvailableDocumentsParameterPeriod = /* @__PURE__ */ (() => __schemas.GetCustomDatevAvailableDocumentsParameterPeriod)();
export type GetCustomDatevAvailableDocumentsParameterPeriod = typeof GetCustomDatevAvailableDocumentsParameterPeriod.infer;

export const GetCustomDatevAvailableDocumentsPositiveResponse = /* @__PURE__ */ (() => __schemas.GetCustomDatevAvailableDocumentsPositiveResponse)();
export type GetCustomDatevAvailableDocumentsPositiveResponse = typeof GetCustomDatevAvailableDocumentsPositiveResponse.infer;

export const PostCustomDatevDownloadDocumentPositiveResponse = /* @__PURE__ */ (() => __schemas.PostCustomDatevDownloadDocumentPositiveResponse)();
export type PostCustomDatevDownloadDocumentPositiveResponse = typeof PostCustomDatevDownloadDocumentPositiveResponse.infer;

export const PostCustomDatevDownloadDocumentRequestBody = /* @__PURE__ */ (() => __schemas.PostCustomDatevDownloadDocumentRequestBody)();
export type PostCustomDatevDownloadDocumentRequestBody = typeof PostCustomDatevDownloadDocumentRequestBody.infer;

export const PostCustomDatevEmployeesEmployeeIdDownloadDocumentParameterEmployeeId = /* @__PURE__ */ (() => __schemas.PostCustomDatevEmployeesEmployeeIdDownloadDocumentParameterEmployeeId)();
export type PostCustomDatevEmployeesEmployeeIdDownloadDocumentParameterEmployeeId = typeof PostCustomDatevEmployeesEmployeeIdDownloadDocumentParameterEmployeeId.infer;

export const PostCustomDatevEmployeesEmployeeIdDownloadDocumentPositiveResponse = /* @__PURE__ */ (() => __schemas.PostCustomDatevEmployeesEmployeeIdDownloadDocumentPositiveResponse)();
export type PostCustomDatevEmployeesEmployeeIdDownloadDocumentPositiveResponse = typeof PostCustomDatevEmployeesEmployeeIdDownloadDocumentPositiveResponse.infer;

export const PostCustomDatevEmployeesEmployeeIdDownloadDocumentRequestBody = /* @__PURE__ */ (() => __schemas.PostCustomDatevEmployeesEmployeeIdDownloadDocumentRequestBody)();
export type PostCustomDatevEmployeesEmployeeIdDownloadDocumentRequestBody = typeof PostCustomDatevEmployeesEmployeeIdDownloadDocumentRequestBody.infer;

export const PostCustomDatevEmployeesEmployeeIdEauRequestsParameterEmployeeId = /* @__PURE__ */ (() => __schemas.PostCustomDatevEmployeesEmployeeIdEauRequestsParameterEmployeeId)();
export type PostCustomDatevEmployeesEmployeeIdEauRequestsParameterEmployeeId = typeof PostCustomDatevEmployeesEmployeeIdEauRequestsParameterEmployeeId.infer;

export const PostCustomDatevEmployeesEmployeeIdEauRequestsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostCustomDatevEmployeesEmployeeIdEauRequestsPositiveResponse)();
export type PostCustomDatevEmployeesEmployeeIdEauRequestsPositiveResponse = typeof PostCustomDatevEmployeesEmployeeIdEauRequestsPositiveResponse.infer;

export const PostCustomDatevEmployeesEmployeeIdEauRequestsRequestBody = /* @__PURE__ */ (() => __schemas.PostCustomDatevEmployeesEmployeeIdEauRequestsRequestBody)();
export type PostCustomDatevEmployeesEmployeeIdEauRequestsRequestBody = typeof PostCustomDatevEmployeesEmployeeIdEauRequestsRequestBody.infer;

export const PutCustomDatevEmployeesEmployeeIdPreparePayrollParameterEmployeeId = /* @__PURE__ */ (() => __schemas.PutCustomDatevEmployeesEmployeeIdPreparePayrollParameterEmployeeId)();
export type PutCustomDatevEmployeesEmployeeIdPreparePayrollParameterEmployeeId = typeof PutCustomDatevEmployeesEmployeeIdPreparePayrollParameterEmployeeId.infer;

export const PutCustomDatevEmployeesEmployeeIdPreparePayrollPositiveResponse = /* @__PURE__ */ (() => __schemas.PutCustomDatevEmployeesEmployeeIdPreparePayrollPositiveResponse)();
export type PutCustomDatevEmployeesEmployeeIdPreparePayrollPositiveResponse = typeof PutCustomDatevEmployeesEmployeeIdPreparePayrollPositiveResponse.infer;

export const PutCustomDatevEmployeesEmployeeIdPreparePayrollRequestBody = /* @__PURE__ */ (() => __schemas.PutCustomDatevEmployeesEmployeeIdPreparePayrollRequestBody)();
export type PutCustomDatevEmployeesEmployeeIdPreparePayrollRequestBody = typeof PutCustomDatevEmployeesEmployeeIdPreparePayrollRequestBody.infer;

export const PutCustomDatevEmployeesEmployeeIdCompensationsParameterEmployeeId = /* @__PURE__ */ (() => __schemas.PutCustomDatevEmployeesEmployeeIdCompensationsParameterEmployeeId)();
export type PutCustomDatevEmployeesEmployeeIdCompensationsParameterEmployeeId = typeof PutCustomDatevEmployeesEmployeeIdCompensationsParameterEmployeeId.infer;

export const PutCustomDatevEmployeesEmployeeIdCompensationsPositiveResponse = /* @__PURE__ */ (() => __schemas.PutCustomDatevEmployeesEmployeeIdCompensationsPositiveResponse)();
export type PutCustomDatevEmployeesEmployeeIdCompensationsPositiveResponse = typeof PutCustomDatevEmployeesEmployeeIdCompensationsPositiveResponse.infer;

export const PutCustomDatevEmployeesEmployeeIdCompensationsRequestBody = /* @__PURE__ */ (() => __schemas.PutCustomDatevEmployeesEmployeeIdCompensationsRequestBody)();
export type PutCustomDatevEmployeesEmployeeIdCompensationsRequestBody = typeof PutCustomDatevEmployeesEmployeeIdCompensationsRequestBody.infer;

export const GetCustomDatevCheckWritePermissionPositiveResponse = /* @__PURE__ */ (() => __schemas.GetCustomDatevCheckWritePermissionPositiveResponse)();
export type GetCustomDatevCheckWritePermissionPositiveResponse = typeof GetCustomDatevCheckWritePermissionPositiveResponse.infer;

export const GetCustomDatevDataPushesPositiveResponse = /* @__PURE__ */ (() => __schemas.GetCustomDatevDataPushesPositiveResponse)();
export type GetCustomDatevDataPushesPositiveResponse = typeof GetCustomDatevDataPushesPositiveResponse.infer;

export const PostCustomDatevPushDataGeneralPositiveResponse = /* @__PURE__ */ (() => __schemas.PostCustomDatevPushDataGeneralPositiveResponse)();
export type PostCustomDatevPushDataGeneralPositiveResponse = typeof PostCustomDatevPushDataGeneralPositiveResponse.infer;

export const PostCustomDatevPushDataGeneralRequestBody = /* @__PURE__ */ (() => __schemas.PostCustomDatevPushDataGeneralRequestBody)();
export type PostCustomDatevPushDataGeneralRequestBody = typeof PostCustomDatevPushDataGeneralRequestBody.infer;

export const PostCustomDatevPushDataPayrollPositiveResponse = /* @__PURE__ */ (() => __schemas.PostCustomDatevPushDataPayrollPositiveResponse)();
export type PostCustomDatevPushDataPayrollPositiveResponse = typeof PostCustomDatevPushDataPayrollPositiveResponse.infer;

export const PostCustomDatevPushDataPayrollRequestBody = /* @__PURE__ */ (() => __schemas.PostCustomDatevPushDataPayrollRequestBody)();
export type PostCustomDatevPushDataPayrollRequestBody = typeof PostCustomDatevPushDataPayrollRequestBody.infer;

export const PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsParameterEmployeeId = /* @__PURE__ */ (() => __schemas.PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsParameterEmployeeId)();
export type PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsParameterEmployeeId = typeof PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsParameterEmployeeId.infer;

export const PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsPositiveResponse = /* @__PURE__ */ (() => __schemas.PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsPositiveResponse)();
export type PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsPositiveResponse = typeof PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsPositiveResponse.infer;

export const PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsRequestBody = /* @__PURE__ */ (() => __schemas.PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsRequestBody)();
export type PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsRequestBody = typeof PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsRequestBody.infer;

export const DataChangedWebhookPayload = /* @__PURE__ */ (() => __schemas.DataChangedWebhookPayload)();
export type DataChangedWebhookPayload = typeof DataChangedWebhookPayload.infer;

export const ConnectionFlowFailedWebhookPayload = /* @__PURE__ */ (() => __schemas.ConnectionFlowFailedWebhookPayload)();
export type ConnectionFlowFailedWebhookPayload = typeof ConnectionFlowFailedWebhookPayload.infer;

export const IntegrationCreatedWebhookPayload = /* @__PURE__ */ (() => __schemas.IntegrationCreatedWebhookPayload)();
export type IntegrationCreatedWebhookPayload = typeof IntegrationCreatedWebhookPayload.infer;

export const IntegrationDeletedWebhookPayload = /* @__PURE__ */ (() => __schemas.IntegrationDeletedWebhookPayload)();
export type IntegrationDeletedWebhookPayload = typeof IntegrationDeletedWebhookPayload.infer;

export const AssessmentOrderReceivedWebhookPayload = /* @__PURE__ */ (() => __schemas.AssessmentOrderReceivedWebhookPayload)();
export type AssessmentOrderReceivedWebhookPayload = typeof AssessmentOrderReceivedWebhookPayload.infer;

export const InlineAssessmentOrderReceivedWebhookPayload = /* @__PURE__ */ (() => __schemas.InlineAssessmentOrderReceivedWebhookPayload)();
export type InlineAssessmentOrderReceivedWebhookPayload = typeof InlineAssessmentOrderReceivedWebhookPayload.infer;

export const IntegrationStateChangedWebhookPayload = /* @__PURE__ */ (() => __schemas.IntegrationStateChangedWebhookPayload)();
export type IntegrationStateChangedWebhookPayload = typeof IntegrationStateChangedWebhookPayload.infer;

export const AiApplyApplicationStatusUpdatedWebhookPayload = /* @__PURE__ */ (() => __schemas.AiApplyApplicationStatusUpdatedWebhookPayload)();
export type AiApplyApplicationStatusUpdatedWebhookPayload = typeof AiApplyApplicationStatusUpdatedWebhookPayload.infer;

export const AiApplyJobPostingStatusUpdatedWebhookPayload = /* @__PURE__ */ (() => __schemas.AiApplyJobPostingStatusUpdatedWebhookPayload)();
export type AiApplyJobPostingStatusUpdatedWebhookPayload = typeof AiApplyJobPostingStatusUpdatedWebhookPayload.infer;

export const SyncFinishedWebhookPayload = /* @__PURE__ */ (() => __schemas.SyncFinishedWebhookPayload)();
export type SyncFinishedWebhookPayload = typeof SyncFinishedWebhookPayload.infer;

export const BulkImportJobPostingLocation = /* @__PURE__ */ (() => __schemas.BulkImportJobPostingLocation)();
export type BulkImportJobPostingLocation = typeof BulkImportJobPostingLocation.infer;

export const BulkImportJobPostingInput = /* @__PURE__ */ (() => __schemas.BulkImportJobPostingInput)();
export type BulkImportJobPostingInput = typeof BulkImportJobPostingInput.infer;

export const BulkImportResponse = /* @__PURE__ */ (() => __schemas.BulkImportResponse)();
export type BulkImportResponse = typeof BulkImportResponse.infer;
// </Schemas>

// <Endpoints>
export type get_GetCheckApiKey = typeof get_GetCheckApiKey;
export const get_GetCheckApiKey = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/check-api-key'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: GetCheckApiKeyPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostForceSync = typeof post_PostForceSync;
export const post_PostForceSync = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/force-sync'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostForceSyncRequestBody },
  responses: { 200: PostForceSyncPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostPassthroughToolApi = typeof post_PostPassthroughToolApi;
export const post_PostPassthroughToolApi = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/passthrough/{tool}/{api}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ tool: PostPassthroughToolApiParameterTool, api: PostPassthroughToolApiParameterApi }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostPassthroughToolApiRequestBody },
  responses: { 200: PostPassthroughToolApiPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type delete_DeleteIntegrationsIntegrationId = typeof delete_DeleteIntegrationsIntegrationId;
export const delete_DeleteIntegrationsIntegrationId = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/integrations/{integration_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ integration_id: DeleteIntegrationsIntegrationIdParameterIntegrationId }).onUndeclaredKey("reject"), body: DeleteIntegrationsIntegrationIdRequestBody },
  responses: { 200: DeleteIntegrationsIntegrationIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetIntegrationsIntegrationId = typeof get_GetIntegrationsIntegrationId;
export const get_GetIntegrationsIntegrationId = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/integrations/{integration_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ integration_id: GetIntegrationsIntegrationIdParameterIntegrationId }).onUndeclaredKey("reject") },
  responses: { 200: GetIntegrationsIntegrationIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type put_PutIntegrationsIntegrationIdEnabled = typeof put_PutIntegrationsIntegrationIdEnabled;
export const put_PutIntegrationsIntegrationIdEnabled = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/integrations/{integration_id}/enabled'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ integration_id: PutIntegrationsIntegrationIdEnabledParameterIntegrationId }).onUndeclaredKey("reject"), body: PutIntegrationsIntegrationIdEnabledRequestBody },
  responses: { 200: PutIntegrationsIntegrationIdEnabledPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostIntegrationsIntegrationIdRelink = typeof post_PostIntegrationsIntegrationIdRelink;
export const post_PostIntegrationsIntegrationIdRelink = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/integrations/{integration_id}/relink'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ integration_id: PostIntegrationsIntegrationIdRelinkParameterIntegrationId }).onUndeclaredKey("reject"), body: PostIntegrationsIntegrationIdRelinkRequestBody },
  responses: { 200: PostIntegrationsIntegrationIdRelinkPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostIntegrationsIntegrationIdSetupLink = typeof post_PostIntegrationsIntegrationIdSetupLink;
export const post_PostIntegrationsIntegrationIdSetupLink = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/integrations/{integration_id}/setup-link'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ integration_id: PostIntegrationsIntegrationIdSetupLinkParameterIntegrationId }).onUndeclaredKey("reject"), body: PostIntegrationsIntegrationIdSetupLinkRequestBody },
  responses: { 200: PostIntegrationsIntegrationIdSetupLinkPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetIntegrationsIntegrationIdIntegrationFields = typeof get_GetIntegrationsIntegrationIdIntegrationFields;
export const get_GetIntegrationsIntegrationIdIntegrationFields = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/integrations/{integration_id}/integration-fields'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetIntegrationsIntegrationIdIntegrationFieldsParameterCursor, page_size: GetIntegrationsIntegrationIdIntegrationFieldsParameterPageSize }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ integration_id: GetIntegrationsIntegrationIdIntegrationFieldsParameterIntegrationId }).onUndeclaredKey("reject") },
  responses: { 200: GetIntegrationsIntegrationIdIntegrationFieldsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type patch_PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldId = typeof patch_PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldId;
export const patch_PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldId = {
  method: /* @__PURE__ */ type("'PATCH'"),
  path: /* @__PURE__ */ type("'/integrations/{integration_id}/integration-fields/{integration_field_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ integration_id: PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationId, integration_field_id: PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdParameterIntegrationFieldId }).onUndeclaredKey("reject"), body: PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdRequestBody },
  responses: { 200: PatchIntegrationsIntegrationIdIntegrationFieldsIntegrationFieldIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetIntegrationsIntegrationIdCustomFields = typeof get_GetIntegrationsIntegrationIdCustomFields;
export const get_GetIntegrationsIntegrationIdCustomFields = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/integrations/{integration_id}/custom-fields'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetIntegrationsIntegrationIdCustomFieldsParameterCursor, page_size: GetIntegrationsIntegrationIdCustomFieldsParameterPageSize }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ integration_id: GetIntegrationsIntegrationIdCustomFieldsParameterIntegrationId }).onUndeclaredKey("reject") },
  responses: { 200: GetIntegrationsIntegrationIdCustomFieldsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type put_PutIntegrationsIntegrationIdCustomFieldsCustomFieldId = typeof put_PutIntegrationsIntegrationIdCustomFieldsCustomFieldId;
export const put_PutIntegrationsIntegrationIdCustomFieldsCustomFieldId = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/integrations/{integration_id}/custom-fields/{custom_field_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ integration_id: PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterIntegrationId, custom_field_id: PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdParameterCustomFieldId }).onUndeclaredKey("reject"), body: PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdRequestBody },
  responses: { 200: PutIntegrationsIntegrationIdCustomFieldsCustomFieldIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetToolsCategory = typeof get_GetToolsCategory;
export const get_GetToolsCategory = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/tools/{category}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ category: GetToolsCategoryParameterCategory }).onUndeclaredKey("reject") },
  responses: { 200: GetToolsCategoryPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostHrisProvisioningGroupsGroupIdDiff = typeof post_PostHrisProvisioningGroupsGroupIdDiff;
export const post_PostHrisProvisioningGroupsGroupIdDiff = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/hris/provisioning-groups/{group_id}/diff'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ group_id: PostHrisProvisioningGroupsGroupIdDiffParameterGroupId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostHrisProvisioningGroupsGroupIdDiffRequestBody },
  responses: { 200: PostHrisProvisioningGroupsGroupIdDiffPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostHrisProvisioningGroupsGroupIdSetupLinks = typeof post_PostHrisProvisioningGroupsGroupIdSetupLinks;
export const post_PostHrisProvisioningGroupsGroupIdSetupLinks = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/hris/provisioning-groups/{group_id}/setup-links'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ group_id: PostHrisProvisioningGroupsGroupIdSetupLinksParameterGroupId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostHrisProvisioningGroupsGroupIdSetupLinksRequestBody },
  responses: { 200: PostHrisProvisioningGroupsGroupIdSetupLinksPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisEmployees = typeof get_GetHrisEmployees;
export const get_GetHrisEmployees = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/employees'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisEmployeesParameterCursor, page_size: GetHrisEmployeesParameterPageSize, updated_after: GetHrisEmployeesParameterUpdatedAfter, include_deleted: GetHrisEmployeesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisEmployeesParameterIgnoreUnsupportedFilters, ids: GetHrisEmployeesParameterIds, remote_ids: GetHrisEmployeesParameterRemoteIds, employment_status: GetHrisEmployeesParameterEmploymentStatus, employment_statuses: GetHrisEmployeesParameterEmploymentStatuses, group_ids: GetHrisEmployeesParameterGroupIds, legal_entity_ids: GetHrisEmployeesParameterLegalEntityIds, work_location_ids: GetHrisEmployeesParameterWorkLocationIds, work_emails: GetHrisEmployeesParameterWorkEmails, personal_emails: GetHrisEmployeesParameterPersonalEmails, custom_fields: GetHrisEmployeesParameterCustomFields }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisEmployeesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostHrisEmployees = typeof post_PostHrisEmployees;
export const post_PostHrisEmployees = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/hris/employees'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostHrisEmployeesRequestBody },
  responses: { 200: PostHrisEmployeesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisEmployeesForm = typeof get_GetHrisEmployeesForm;
export const get_GetHrisEmployeesForm = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/employees/form'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisEmployeesFormPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostHrisEmployeesForm = typeof post_PostHrisEmployeesForm;
export const post_PostHrisEmployeesForm = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/hris/employees/form'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostHrisEmployeesFormRequestBody },
  responses: { 200: PostHrisEmployeesFormPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type patch_PatchHrisEmployeesEmployeeId = typeof patch_PatchHrisEmployeesEmployeeId;
export const patch_PatchHrisEmployeesEmployeeId = {
  method: /* @__PURE__ */ type("'PATCH'"),
  path: /* @__PURE__ */ type("'/hris/employees/{employee_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ employee_id: PatchHrisEmployeesEmployeeIdParameterEmployeeId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PatchHrisEmployeesEmployeeIdRequestBody },
  responses: { 200: PatchHrisEmployeesEmployeeIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostHrisEmployeesEmployeeIdDocuments = typeof post_PostHrisEmployeesEmployeeIdDocuments;
export const post_PostHrisEmployeesEmployeeIdDocuments = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/hris/employees/{employee_id}/documents'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ employee_id: PostHrisEmployeesEmployeeIdDocumentsParameterEmployeeId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostHrisEmployeesEmployeeIdDocumentsRequestBody },
  responses: { 200: PostHrisEmployeesEmployeeIdDocumentsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisEmployeeDocumentCategories = typeof get_GetHrisEmployeeDocumentCategories;
export const get_GetHrisEmployeeDocumentCategories = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/employee-document-categories'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisEmployeeDocumentCategoriesParameterCursor, page_size: GetHrisEmployeeDocumentCategoriesParameterPageSize, updated_after: GetHrisEmployeeDocumentCategoriesParameterUpdatedAfter, include_deleted: GetHrisEmployeeDocumentCategoriesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisEmployeeDocumentCategoriesParameterIgnoreUnsupportedFilters, ids: GetHrisEmployeeDocumentCategoriesParameterIds, remote_ids: GetHrisEmployeeDocumentCategoriesParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisEmployeeDocumentCategoriesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisTeams = typeof get_GetHrisTeams;
export const get_GetHrisTeams = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/teams'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisTeamsParameterCursor, page_size: GetHrisTeamsParameterPageSize, updated_after: GetHrisTeamsParameterUpdatedAfter, include_deleted: GetHrisTeamsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisTeamsParameterIgnoreUnsupportedFilters, ids: GetHrisTeamsParameterIds, remote_ids: GetHrisTeamsParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisTeamsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisGroups = typeof get_GetHrisGroups;
export const get_GetHrisGroups = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/groups'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisGroupsParameterCursor, page_size: GetHrisGroupsParameterPageSize, updated_after: GetHrisGroupsParameterUpdatedAfter, include_deleted: GetHrisGroupsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisGroupsParameterIgnoreUnsupportedFilters, ids: GetHrisGroupsParameterIds, remote_ids: GetHrisGroupsParameterRemoteIds, types: GetHrisGroupsParameterTypes, name_contains: GetHrisGroupsParameterNameContains }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisGroupsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisEmployments = typeof get_GetHrisEmployments;
export const get_GetHrisEmployments = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/employments'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisEmploymentsParameterCursor, page_size: GetHrisEmploymentsParameterPageSize, updated_after: GetHrisEmploymentsParameterUpdatedAfter, include_deleted: GetHrisEmploymentsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisEmploymentsParameterIgnoreUnsupportedFilters, ids: GetHrisEmploymentsParameterIds, remote_ids: GetHrisEmploymentsParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisEmploymentsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisLocations = typeof get_GetHrisLocations;
export const get_GetHrisLocations = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/locations'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisLocationsParameterCursor, page_size: GetHrisLocationsParameterPageSize, updated_after: GetHrisLocationsParameterUpdatedAfter, include_deleted: GetHrisLocationsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisLocationsParameterIgnoreUnsupportedFilters, ids: GetHrisLocationsParameterIds, remote_ids: GetHrisLocationsParameterRemoteIds, name_contains: GetHrisLocationsParameterNameContains }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisLocationsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisAbsenceTypes = typeof get_GetHrisAbsenceTypes;
export const get_GetHrisAbsenceTypes = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/absence-types'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisAbsenceTypesParameterCursor, page_size: GetHrisAbsenceTypesParameterPageSize, updated_after: GetHrisAbsenceTypesParameterUpdatedAfter, include_deleted: GetHrisAbsenceTypesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisAbsenceTypesParameterIgnoreUnsupportedFilters, ids: GetHrisAbsenceTypesParameterIds, remote_ids: GetHrisAbsenceTypesParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisAbsenceTypesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisTimeOffBalances = typeof get_GetHrisTimeOffBalances;
export const get_GetHrisTimeOffBalances = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/time-off-balances'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisTimeOffBalancesParameterCursor, page_size: GetHrisTimeOffBalancesParameterPageSize, updated_after: GetHrisTimeOffBalancesParameterUpdatedAfter, include_deleted: GetHrisTimeOffBalancesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisTimeOffBalancesParameterIgnoreUnsupportedFilters, ids: GetHrisTimeOffBalancesParameterIds, remote_ids: GetHrisTimeOffBalancesParameterRemoteIds, employee_id: GetHrisTimeOffBalancesParameterEmployeeId }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisTimeOffBalancesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisAbsences = typeof get_GetHrisAbsences;
export const get_GetHrisAbsences = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/absences'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisAbsencesParameterCursor, page_size: GetHrisAbsencesParameterPageSize, updated_after: GetHrisAbsencesParameterUpdatedAfter, include_deleted: GetHrisAbsencesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisAbsencesParameterIgnoreUnsupportedFilters, ids: GetHrisAbsencesParameterIds, remote_ids: GetHrisAbsencesParameterRemoteIds, date_from: GetHrisAbsencesParameterDateFrom, date_until: GetHrisAbsencesParameterDateUntil, type_ids: GetHrisAbsencesParameterTypeIds, employee_id: GetHrisAbsencesParameterEmployeeId, time_from: GetHrisAbsencesParameterTimeFrom, time_until: GetHrisAbsencesParameterTimeUntil }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisAbsencesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostHrisAbsences = typeof post_PostHrisAbsences;
export const post_PostHrisAbsences = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/hris/absences'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostHrisAbsencesRequestBody },
  responses: { 200: PostHrisAbsencesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type delete_DeleteHrisAbsencesAbsenceId = typeof delete_DeleteHrisAbsencesAbsenceId;
export const delete_DeleteHrisAbsencesAbsenceId = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/hris/absences/{absence_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ absence_id: DeleteHrisAbsencesAbsenceIdParameterAbsenceId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: DeleteHrisAbsencesAbsenceIdRequestBody },
  responses: { 200: DeleteHrisAbsencesAbsenceIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisLegalEntities = typeof get_GetHrisLegalEntities;
export const get_GetHrisLegalEntities = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/legal-entities'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisLegalEntitiesParameterCursor, page_size: GetHrisLegalEntitiesParameterPageSize, updated_after: GetHrisLegalEntitiesParameterUpdatedAfter, include_deleted: GetHrisLegalEntitiesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisLegalEntitiesParameterIgnoreUnsupportedFilters, ids: GetHrisLegalEntitiesParameterIds, remote_ids: GetHrisLegalEntitiesParameterRemoteIds, name_contains: GetHrisLegalEntitiesParameterNameContains }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisLegalEntitiesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisTimesheets = typeof get_GetHrisTimesheets;
export const get_GetHrisTimesheets = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/timesheets'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisTimesheetsParameterCursor, page_size: GetHrisTimesheetsParameterPageSize, updated_after: GetHrisTimesheetsParameterUpdatedAfter, include_deleted: GetHrisTimesheetsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisTimesheetsParameterIgnoreUnsupportedFilters, ids: GetHrisTimesheetsParameterIds, remote_ids: GetHrisTimesheetsParameterRemoteIds, employee_id: GetHrisTimesheetsParameterEmployeeId, started_before: GetHrisTimesheetsParameterStartedBefore, started_after: GetHrisTimesheetsParameterStartedAfter, ended_before: GetHrisTimesheetsParameterEndedBefore, ended_after: GetHrisTimesheetsParameterEndedAfter }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisTimesheetsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisPerformanceReviewCycles = typeof get_GetHrisPerformanceReviewCycles;
export const get_GetHrisPerformanceReviewCycles = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/performance-review-cycles'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisPerformanceReviewCyclesParameterCursor, page_size: GetHrisPerformanceReviewCyclesParameterPageSize, updated_after: GetHrisPerformanceReviewCyclesParameterUpdatedAfter, include_deleted: GetHrisPerformanceReviewCyclesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisPerformanceReviewCyclesParameterIgnoreUnsupportedFilters, ids: GetHrisPerformanceReviewCyclesParameterIds, remote_ids: GetHrisPerformanceReviewCyclesParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisPerformanceReviewCyclesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisPerformanceReviews = typeof get_GetHrisPerformanceReviews;
export const get_GetHrisPerformanceReviews = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/performance-reviews'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisPerformanceReviewsParameterCursor, page_size: GetHrisPerformanceReviewsParameterPageSize, updated_after: GetHrisPerformanceReviewsParameterUpdatedAfter, include_deleted: GetHrisPerformanceReviewsParameterIncludeDeleted, ignore_unsupported_filters: GetHrisPerformanceReviewsParameterIgnoreUnsupportedFilters, ids: GetHrisPerformanceReviewsParameterIds, remote_ids: GetHrisPerformanceReviewsParameterRemoteIds, types: GetHrisPerformanceReviewsParameterTypes, review_cycle_ids: GetHrisPerformanceReviewsParameterReviewCycleIds, reviewee_ids: GetHrisPerformanceReviewsParameterRevieweeIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisPerformanceReviewsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisSkills = typeof get_GetHrisSkills;
export const get_GetHrisSkills = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/skills'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ ids: GetHrisSkillsParameterIds, remote_ids: GetHrisSkillsParameterRemoteIds, name_contains: GetHrisSkillsParameterNameContains }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisSkillsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostHrisSkills = typeof post_PostHrisSkills;
export const post_PostHrisSkills = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/hris/skills'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostHrisSkillsRequestBody },
  responses: { 200: PostHrisSkillsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type patch_PatchHrisSkillsSkillId = typeof patch_PatchHrisSkillsSkillId;
export const patch_PatchHrisSkillsSkillId = {
  method: /* @__PURE__ */ type("'PATCH'"),
  path: /* @__PURE__ */ type("'/hris/skills/{skill_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ skill_id: PatchHrisSkillsSkillIdParameterSkillId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PatchHrisSkillsSkillIdRequestBody },
  responses: { 200: PatchHrisSkillsSkillIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type delete_DeleteHrisSkillsSkillId = typeof delete_DeleteHrisSkillsSkillId;
export const delete_DeleteHrisSkillsSkillId = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/hris/skills/{skill_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ skill_id: DeleteHrisSkillsSkillIdParameterSkillId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: DeleteHrisSkillsSkillIdRequestBody },
  responses: { 200: DeleteHrisSkillsSkillIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisEmployeeSkillAssignments = typeof get_GetHrisEmployeeSkillAssignments;
export const get_GetHrisEmployeeSkillAssignments = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/employee-skill-assignments'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ ids: GetHrisEmployeeSkillAssignmentsParameterIds, remote_ids: GetHrisEmployeeSkillAssignmentsParameterRemoteIds, employee_ids: GetHrisEmployeeSkillAssignmentsParameterEmployeeIds, skill_ids: GetHrisEmployeeSkillAssignmentsParameterSkillIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisEmployeeSkillAssignmentsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostHrisEmployeeSkillAssignments = typeof post_PostHrisEmployeeSkillAssignments;
export const post_PostHrisEmployeeSkillAssignments = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/hris/employee-skill-assignments'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostHrisEmployeeSkillAssignmentsRequestBody },
  responses: { 200: PostHrisEmployeeSkillAssignmentsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type patch_PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId = typeof patch_PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId;
export const patch_PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId = {
  method: /* @__PURE__ */ type("'PATCH'"),
  path: /* @__PURE__ */ type("'/hris/employee-skill-assignments/{employee_skill_assignment_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ employee_skill_assignment_id: PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody },
  responses: { 200: PatchHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type delete_DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId = typeof delete_DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId;
export const delete_DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentId = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/hris/employee-skill-assignments/{employee_skill_assignment_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ employee_skill_assignment_id: DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdParameterEmployeeSkillAssignmentId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdRequestBody },
  responses: { 200: DeleteHrisEmployeeSkillAssignmentsEmployeeSkillAssignmentIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetHrisStaffingEntities = typeof get_GetHrisStaffingEntities;
export const get_GetHrisStaffingEntities = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/hris/staffing-entities'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetHrisStaffingEntitiesParameterCursor, page_size: GetHrisStaffingEntitiesParameterPageSize, updated_after: GetHrisStaffingEntitiesParameterUpdatedAfter, include_deleted: GetHrisStaffingEntitiesParameterIncludeDeleted, ignore_unsupported_filters: GetHrisStaffingEntitiesParameterIgnoreUnsupportedFilters, ids: GetHrisStaffingEntitiesParameterIds, remote_ids: GetHrisStaffingEntitiesParameterRemoteIds, model_types: GetHrisStaffingEntitiesParameterModelTypes, statuses: GetHrisStaffingEntitiesParameterStatuses }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetHrisStaffingEntitiesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "HRIS.EMPLOYEE_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsApplications = typeof get_GetAtsApplications;
export const get_GetAtsApplications = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/applications'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAtsApplicationsParameterCursor, page_size: GetAtsApplicationsParameterPageSize, updated_after: GetAtsApplicationsParameterUpdatedAfter, include_deleted: GetAtsApplicationsParameterIncludeDeleted, ignore_unsupported_filters: GetAtsApplicationsParameterIgnoreUnsupportedFilters, ids: GetAtsApplicationsParameterIds, remote_ids: GetAtsApplicationsParameterRemoteIds, outcome: GetAtsApplicationsParameterOutcome, outcomes: GetAtsApplicationsParameterOutcomes, job_ids: GetAtsApplicationsParameterJobIds, job_remote_ids: GetAtsApplicationsParameterJobRemoteIds, current_stage_ids: GetAtsApplicationsParameterCurrentStageIds, remote_created_after: GetAtsApplicationsParameterRemoteCreatedAfter }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsApplicationsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type put_PutAtsApplicationsApplicationIdStage = typeof put_PutAtsApplicationsApplicationIdStage;
export const put_PutAtsApplicationsApplicationIdStage = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/ats/applications/{application_id}/stage'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ application_id: PutAtsApplicationsApplicationIdStageParameterApplicationId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PutAtsApplicationsApplicationIdStageRequestBody },
  responses: { 200: PutAtsApplicationsApplicationIdStagePositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsApplicationsApplicationIdResultLinks = typeof post_PostAtsApplicationsApplicationIdResultLinks;
export const post_PostAtsApplicationsApplicationIdResultLinks = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/applications/{application_id}/result-links'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ application_id: PostAtsApplicationsApplicationIdResultLinksParameterApplicationId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsApplicationsApplicationIdResultLinksRequestBody },
  responses: { 200: PostAtsApplicationsApplicationIdResultLinksPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsApplicationsApplicationIdNotes = typeof post_PostAtsApplicationsApplicationIdNotes;
export const post_PostAtsApplicationsApplicationIdNotes = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/applications/{application_id}/notes'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ application_id: PostAtsApplicationsApplicationIdNotesParameterApplicationId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsApplicationsApplicationIdNotesRequestBody },
  responses: { 200: PostAtsApplicationsApplicationIdNotesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsApplicationsApplicationIdAttachments = typeof get_GetAtsApplicationsApplicationIdAttachments;
export const get_GetAtsApplicationsApplicationIdAttachments = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/applications/{application_id}/attachments'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ application_id: GetAtsApplicationsApplicationIdAttachmentsParameterApplicationId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsApplicationsApplicationIdAttachmentsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsApplicationsApplicationIdAttachments = typeof post_PostAtsApplicationsApplicationIdAttachments;
export const post_PostAtsApplicationsApplicationIdAttachments = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/applications/{application_id}/attachments'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ application_id: PostAtsApplicationsApplicationIdAttachmentsParameterApplicationId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsApplicationsApplicationIdAttachmentsRequestBody },
  responses: { 200: PostAtsApplicationsApplicationIdAttachmentsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsApplicationsApplicationIdReject = typeof post_PostAtsApplicationsApplicationIdReject;
export const post_PostAtsApplicationsApplicationIdReject = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/applications/{application_id}/reject'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ application_id: PostAtsApplicationsApplicationIdRejectParameterApplicationId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsApplicationsApplicationIdRejectRequestBody },
  responses: { 200: PostAtsApplicationsApplicationIdRejectPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsApplicationsApplicationIdInterviews = typeof post_PostAtsApplicationsApplicationIdInterviews;
export const post_PostAtsApplicationsApplicationIdInterviews = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/applications/{application_id}/interviews'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ application_id: PostAtsApplicationsApplicationIdInterviewsParameterApplicationId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsApplicationsApplicationIdInterviewsRequestBody },
  responses: { 200: PostAtsApplicationsApplicationIdInterviewsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type patch_PatchAtsApplicationsApplicationIdInterviews = typeof patch_PatchAtsApplicationsApplicationIdInterviews;
export const patch_PatchAtsApplicationsApplicationIdInterviews = {
  method: /* @__PURE__ */ type("'PATCH'"),
  path: /* @__PURE__ */ type("'/ats/applications/{application_id}/interviews'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ application_id: PatchAtsApplicationsApplicationIdInterviewsParameterApplicationId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PatchAtsApplicationsApplicationIdInterviewsRequestBody },
  responses: { 200: PatchAtsApplicationsApplicationIdInterviewsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsCandidates = typeof get_GetAtsCandidates;
export const get_GetAtsCandidates = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/candidates'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAtsCandidatesParameterCursor, page_size: GetAtsCandidatesParameterPageSize, updated_after: GetAtsCandidatesParameterUpdatedAfter, include_deleted: GetAtsCandidatesParameterIncludeDeleted, ignore_unsupported_filters: GetAtsCandidatesParameterIgnoreUnsupportedFilters, ids: GetAtsCandidatesParameterIds, remote_ids: GetAtsCandidatesParameterRemoteIds, email: GetAtsCandidatesParameterEmail, job_ids: GetAtsCandidatesParameterJobIds, first_name: GetAtsCandidatesParameterFirstName, last_name: GetAtsCandidatesParameterLastName }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsCandidatesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsCandidates = typeof post_PostAtsCandidates;
export const post_PostAtsCandidates = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/candidates'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsCandidatesRequestBody },
  responses: { 200: PostAtsCandidatesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsCandidatesCandidateIdAttachments = typeof get_GetAtsCandidatesCandidateIdAttachments;
export const get_GetAtsCandidatesCandidateIdAttachments = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/candidates/{candidate_id}/attachments'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ candidate_id: GetAtsCandidatesCandidateIdAttachmentsParameterCandidateId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsCandidatesCandidateIdAttachmentsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsCandidatesCandidateIdAttachments = typeof post_PostAtsCandidatesCandidateIdAttachments;
export const post_PostAtsCandidatesCandidateIdAttachments = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/candidates/{candidate_id}/attachments'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ candidate_id: PostAtsCandidatesCandidateIdAttachmentsParameterCandidateId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsCandidatesCandidateIdAttachmentsRequestBody },
  responses: { 200: PostAtsCandidatesCandidateIdAttachmentsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsCandidatesCandidateIdResultLinks = typeof post_PostAtsCandidatesCandidateIdResultLinks;
export const post_PostAtsCandidatesCandidateIdResultLinks = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/candidates/{candidate_id}/result-links'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ candidate_id: PostAtsCandidatesCandidateIdResultLinksParameterCandidateId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsCandidatesCandidateIdResultLinksRequestBody },
  responses: { 200: PostAtsCandidatesCandidateIdResultLinksPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsCandidatesCandidateIdTags = typeof post_PostAtsCandidatesCandidateIdTags;
export const post_PostAtsCandidatesCandidateIdTags = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/candidates/{candidate_id}/tags'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ candidate_id: PostAtsCandidatesCandidateIdTagsParameterCandidateId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsCandidatesCandidateIdTagsRequestBody },
  responses: { 200: PostAtsCandidatesCandidateIdTagsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type delete_DeleteAtsCandidatesCandidateIdTags = typeof delete_DeleteAtsCandidatesCandidateIdTags;
export const delete_DeleteAtsCandidatesCandidateIdTags = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/ats/candidates/{candidate_id}/tags'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ candidate_id: DeleteAtsCandidatesCandidateIdTagsParameterCandidateId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: DeleteAtsCandidatesCandidateIdTagsRequestBody },
  responses: { 200: DeleteAtsCandidatesCandidateIdTagsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsTags = typeof get_GetAtsTags;
export const get_GetAtsTags = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/tags'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAtsTagsParameterCursor, page_size: GetAtsTagsParameterPageSize, updated_after: GetAtsTagsParameterUpdatedAfter, include_deleted: GetAtsTagsParameterIncludeDeleted, ignore_unsupported_filters: GetAtsTagsParameterIgnoreUnsupportedFilters, ids: GetAtsTagsParameterIds, remote_ids: GetAtsTagsParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsTagsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsApplicationStages = typeof get_GetAtsApplicationStages;
export const get_GetAtsApplicationStages = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/application-stages'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAtsApplicationStagesParameterCursor, page_size: GetAtsApplicationStagesParameterPageSize, updated_after: GetAtsApplicationStagesParameterUpdatedAfter, include_deleted: GetAtsApplicationStagesParameterIncludeDeleted, ignore_unsupported_filters: GetAtsApplicationStagesParameterIgnoreUnsupportedFilters, ids: GetAtsApplicationStagesParameterIds, remote_ids: GetAtsApplicationStagesParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsApplicationStagesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsJobs = typeof get_GetAtsJobs;
export const get_GetAtsJobs = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/jobs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAtsJobsParameterCursor, page_size: GetAtsJobsParameterPageSize, updated_after: GetAtsJobsParameterUpdatedAfter, include_deleted: GetAtsJobsParameterIncludeDeleted, ignore_unsupported_filters: GetAtsJobsParameterIgnoreUnsupportedFilters, ids: GetAtsJobsParameterIds, remote_ids: GetAtsJobsParameterRemoteIds, job_codes: GetAtsJobsParameterJobCodes, post_url: GetAtsJobsParameterPostUrl, status: GetAtsJobsParameterStatus, statuses: GetAtsJobsParameterStatuses, employment_types: GetAtsJobsParameterEmploymentTypes, visibilities: GetAtsJobsParameterVisibilities, remote_created_after: GetAtsJobsParameterRemoteCreatedAfter, name_contains: GetAtsJobsParameterNameContains }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsJobsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsJobsJobIdApplications = typeof post_PostAtsJobsJobIdApplications;
export const post_PostAtsJobsJobIdApplications = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/jobs/{job_id}/applications'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ job_id: PostAtsJobsJobIdApplicationsParameterJobId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsJobsJobIdApplicationsRequestBody },
  responses: { 200: PostAtsJobsJobIdApplicationsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsUsers = typeof get_GetAtsUsers;
export const get_GetAtsUsers = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/users'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAtsUsersParameterCursor, page_size: GetAtsUsersParameterPageSize, updated_after: GetAtsUsersParameterUpdatedAfter, include_deleted: GetAtsUsersParameterIncludeDeleted, ignore_unsupported_filters: GetAtsUsersParameterIgnoreUnsupportedFilters, ids: GetAtsUsersParameterIds, remote_ids: GetAtsUsersParameterRemoteIds, emails: GetAtsUsersParameterEmails }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsUsersPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsRoles = typeof get_GetAtsRoles;
export const get_GetAtsRoles = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/roles'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAtsRolesParameterCursor, page_size: GetAtsRolesParameterPageSize, updated_after: GetAtsRolesParameterUpdatedAfter, include_deleted: GetAtsRolesParameterIncludeDeleted, ignore_unsupported_filters: GetAtsRolesParameterIgnoreUnsupportedFilters, ids: GetAtsRolesParameterIds, remote_ids: GetAtsRolesParameterRemoteIds, scopes: GetAtsRolesParameterScopes }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsRolesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsOffers = typeof get_GetAtsOffers;
export const get_GetAtsOffers = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/offers'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAtsOffersParameterCursor, page_size: GetAtsOffersParameterPageSize, updated_after: GetAtsOffersParameterUpdatedAfter, include_deleted: GetAtsOffersParameterIncludeDeleted, ignore_unsupported_filters: GetAtsOffersParameterIgnoreUnsupportedFilters, ids: GetAtsOffersParameterIds, remote_ids: GetAtsOffersParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsOffersPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsRejectionReasons = typeof get_GetAtsRejectionReasons;
export const get_GetAtsRejectionReasons = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/rejection-reasons'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAtsRejectionReasonsParameterCursor, page_size: GetAtsRejectionReasonsParameterPageSize, updated_after: GetAtsRejectionReasonsParameterUpdatedAfter, include_deleted: GetAtsRejectionReasonsParameterIncludeDeleted, ignore_unsupported_filters: GetAtsRejectionReasonsParameterIgnoreUnsupportedFilters, ids: GetAtsRejectionReasonsParameterIds, remote_ids: GetAtsRejectionReasonsParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsRejectionReasonsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsInterviews = typeof get_GetAtsInterviews;
export const get_GetAtsInterviews = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/interviews'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAtsInterviewsParameterCursor, page_size: GetAtsInterviewsParameterPageSize, updated_after: GetAtsInterviewsParameterUpdatedAfter, include_deleted: GetAtsInterviewsParameterIncludeDeleted, ignore_unsupported_filters: GetAtsInterviewsParameterIgnoreUnsupportedFilters, ids: GetAtsInterviewsParameterIds, remote_ids: GetAtsInterviewsParameterRemoteIds, job_ids: GetAtsInterviewsParameterJobIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsInterviewsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsActionsAtsCreateCandidate = typeof get_GetAtsActionsAtsCreateCandidate;
export const get_GetAtsActionsAtsCreateCandidate = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/actions/ats_create_candidate'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsActionsAtsCreateCandidatePositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsActionsAtsCreateApplication = typeof get_GetAtsActionsAtsCreateApplication;
export const get_GetAtsActionsAtsCreateApplication = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/actions/ats_create_application'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsActionsAtsCreateApplicationPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsActionsAtsAddApplicationAttachment = typeof get_GetAtsActionsAtsAddApplicationAttachment;
export const get_GetAtsActionsAtsAddApplicationAttachment = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/actions/ats_add_application_attachment'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsActionsAtsAddApplicationAttachmentPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAtsActionsAtsAddCandidateAttachment = typeof get_GetAtsActionsAtsAddCandidateAttachment;
export const get_GetAtsActionsAtsAddCandidateAttachment = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ats/actions/ats_add_candidate_attachment'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAtsActionsAtsAddCandidateAttachmentPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsImportTrackedApplication = typeof post_PostAtsImportTrackedApplication;
export const post_PostAtsImportTrackedApplication = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/import-tracked-application'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsImportTrackedApplicationRequestBody },
  responses: { 200: PostAtsImportTrackedApplicationPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAtsCustomAvionteSyncedJobs = typeof post_PostAtsCustomAvionteSyncedJobs;
export const post_PostAtsCustomAvionteSyncedJobs = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ats/custom/avionte/synced-jobs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostAtsCustomAvionteSyncedJobsRequestBody },
  responses: { 200: PostAtsCustomAvionteSyncedJobsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type delete_DeleteAtsCustomAvionteSyncedJobsJobRemoteId = typeof delete_DeleteAtsCustomAvionteSyncedJobsJobRemoteId;
export const delete_DeleteAtsCustomAvionteSyncedJobsJobRemoteId = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/ats/custom/avionte/synced-jobs/{job_remote_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ job_remote_id: DeleteAtsCustomAvionteSyncedJobsJobRemoteIdParameterJobRemoteId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: DeleteAtsCustomAvionteSyncedJobsJobRemoteIdRequestBody },
  responses: { 200: DeleteAtsCustomAvionteSyncedJobsJobRemoteIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAssessmentPackages = typeof get_GetAssessmentPackages;
export const get_GetAssessmentPackages = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/assessment/packages'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAssessmentPackagesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type put_PutAssessmentPackages = typeof put_PutAssessmentPackages;
export const put_PutAssessmentPackages = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/assessment/packages'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PutAssessmentPackagesRequestBody },
  responses: { 200: PutAssessmentPackagesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAssessmentOrders = typeof get_GetAssessmentOrders;
export const get_GetAssessmentOrders = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/assessment/orders'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAssessmentOrdersParameterCursor, page_size: GetAssessmentOrdersParameterPageSize, ids: GetAssessmentOrdersParameterIds, statuses: GetAssessmentOrdersParameterStatuses, created_after: GetAssessmentOrdersParameterCreatedAfter }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAssessmentOrdersPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAssessmentOrdersOpen = typeof get_GetAssessmentOrdersOpen;
export const get_GetAssessmentOrdersOpen = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/assessment/orders/open'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAssessmentOrdersOpenParameterCursor, page_size: GetAssessmentOrdersOpenParameterPageSize }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetAssessmentOrdersOpenPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type put_PutAssessmentOrdersAssessmentOrderIdResult = typeof put_PutAssessmentOrdersAssessmentOrderIdResult;
export const put_PutAssessmentOrdersAssessmentOrderIdResult = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/assessment/orders/{assessment_order_id}/result'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ assessment_order_id: PutAssessmentOrdersAssessmentOrderIdResultParameterAssessmentOrderId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PutAssessmentOrdersAssessmentOrderIdResultRequestBody },
  responses: { 200: PutAssessmentOrdersAssessmentOrderIdResultPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "INTEGRATION.PERMISSION_MISSING", "INTEGRATION.AUTHENTICATION_INVALID", "INTEGRATION.QA_FAILED", "INTEGRATION.SETUP_SYNC_PENDING", "INTEGRATION.SETUP_INCOMPLETE", "INTEGRATION.INACTIVE", "INTEGRATION.MODEL_NOT_AVAILABLE", "INTEGRATION.MODEL_DISABLED", "INTEGRATION.ACTION_NOT_AVAILABLE", "INTEGRATION.ACTION_DISABLED", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "ATS.JOB_CLOSED", "ATS.APPLICATION_ALREADY_EXISTS").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetLmsUsers = typeof get_GetLmsUsers;
export const get_GetLmsUsers = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/lms/users'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetLmsUsersParameterCursor, page_size: GetLmsUsersParameterPageSize, updated_after: GetLmsUsersParameterUpdatedAfter, include_deleted: GetLmsUsersParameterIncludeDeleted, ignore_unsupported_filters: GetLmsUsersParameterIgnoreUnsupportedFilters, ids: GetLmsUsersParameterIds, remote_ids: GetLmsUsersParameterRemoteIds, work_emails: GetLmsUsersParameterWorkEmails }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetLmsUsersPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetLmsCourseProgressions = typeof get_GetLmsCourseProgressions;
export const get_GetLmsCourseProgressions = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/lms/course-progressions'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetLmsCourseProgressionsParameterCursor, page_size: GetLmsCourseProgressionsParameterPageSize, updated_after: GetLmsCourseProgressionsParameterUpdatedAfter, include_deleted: GetLmsCourseProgressionsParameterIncludeDeleted, ignore_unsupported_filters: GetLmsCourseProgressionsParameterIgnoreUnsupportedFilters, ids: GetLmsCourseProgressionsParameterIds, remote_ids: GetLmsCourseProgressionsParameterRemoteIds, user_ids: GetLmsCourseProgressionsParameterUserIds, course_ids: GetLmsCourseProgressionsParameterCourseIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetLmsCourseProgressionsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostLmsCourseProgressions = typeof post_PostLmsCourseProgressions;
export const post_PostLmsCourseProgressions = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/lms/course-progressions'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostLmsCourseProgressionsRequestBody },
  responses: { 200: PostLmsCourseProgressionsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostLmsCourseProgressionsCourseProgressionIdComplete = typeof post_PostLmsCourseProgressionsCourseProgressionIdComplete;
export const post_PostLmsCourseProgressionsCourseProgressionIdComplete = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/lms/course-progressions/{course_progression_id}/complete'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ course_progression_id: PostLmsCourseProgressionsCourseProgressionIdCompleteParameterCourseProgressionId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostLmsCourseProgressionsCourseProgressionIdCompleteRequestBody },
  responses: { 200: PostLmsCourseProgressionsCourseProgressionIdCompletePositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetLmsCourses = typeof get_GetLmsCourses;
export const get_GetLmsCourses = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/lms/courses'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetLmsCoursesParameterCursor, page_size: GetLmsCoursesParameterPageSize, updated_after: GetLmsCoursesParameterUpdatedAfter, include_deleted: GetLmsCoursesParameterIncludeDeleted, ignore_unsupported_filters: GetLmsCoursesParameterIgnoreUnsupportedFilters, ids: GetLmsCoursesParameterIds, remote_ids: GetLmsCoursesParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetLmsCoursesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostLmsCoursesBulk = typeof post_PostLmsCoursesBulk;
export const post_PostLmsCoursesBulk = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/lms/courses/bulk'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostLmsCoursesBulkRequestBody },
  responses: { 200: PostLmsCoursesBulkPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetLmsCoursesBulkTaskId = typeof get_GetLmsCoursesBulkTaskId;
export const get_GetLmsCoursesBulkTaskId = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/lms/courses/bulk/{task_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ task_id: GetLmsCoursesBulkTaskIdParameterTaskId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetLmsCoursesBulkTaskIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostLmsCoursesCourseIdDeactivate = typeof post_PostLmsCoursesCourseIdDeactivate;
export const post_PostLmsCoursesCourseIdDeactivate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/lms/courses/{course_id}/deactivate'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ course_id: PostLmsCoursesCourseIdDeactivateParameterCourseId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostLmsCoursesCourseIdDeactivateRequestBody },
  responses: { 200: PostLmsCoursesCourseIdDeactivatePositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetLmsSkills = typeof get_GetLmsSkills;
export const get_GetLmsSkills = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/lms/skills'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetLmsSkillsParameterCursor, page_size: GetLmsSkillsParameterPageSize, updated_after: GetLmsSkillsParameterUpdatedAfter, include_deleted: GetLmsSkillsParameterIncludeDeleted, ignore_unsupported_filters: GetLmsSkillsParameterIgnoreUnsupportedFilters, ids: GetLmsSkillsParameterIds, remote_ids: GetLmsSkillsParameterRemoteIds }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetLmsSkillsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAiApplyCareerSites = typeof post_PostAiApplyCareerSites;
export const post_PostAiApplyCareerSites = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ai-apply/career-sites'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: PostAiApplyCareerSitesRequestBody },
  responses: { 200: PostAiApplyCareerSitesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAiApplyCareerSites = typeof get_GetAiApplyCareerSites;
export const get_GetAiApplyCareerSites = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ai-apply/career-sites'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAiApplyCareerSitesParameterCursor, page_size: GetAiApplyCareerSitesParameterPageSize, ids: GetAiApplyCareerSitesParameterIds }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: GetAiApplyCareerSitesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAiApplyPostings = typeof get_GetAiApplyPostings;
export const get_GetAiApplyPostings = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ai-apply/postings'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAiApplyPostingsParameterCursor, page_size: GetAiApplyPostingsParameterPageSize, ids: GetAiApplyPostingsParameterIds, career_site_ids: GetAiApplyPostingsParameterCareerSiteIds, job_codes: GetAiApplyPostingsParameterJobCodes }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: GetAiApplyPostingsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAiApplyPostings = typeof post_PostAiApplyPostings;
export const post_PostAiApplyPostings = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ai-apply/postings'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: PostAiApplyPostingsRequestBody },
  responses: { 200: PostAiApplyPostingsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAiApplyPostingsPostingIdInquire = typeof post_PostAiApplyPostingsPostingIdInquire;
export const post_PostAiApplyPostingsPostingIdInquire = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ai-apply/postings/{posting_id}/inquire'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ posting_id: PostAiApplyPostingsPostingIdInquireParameterPostingId }).onUndeclaredKey("reject"), body: PostAiApplyPostingsPostingIdInquireRequestBody },
  responses: { 200: PostAiApplyPostingsPostingIdInquirePositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAiApplyApply = typeof post_PostAiApplyApply;
export const post_PostAiApplyApply = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ai-apply/apply'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: PostAiApplyApplyRequestBody },
  responses: { 200: PostAiApplyApplyPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAiApplyApplications = typeof get_GetAiApplyApplications;
export const get_GetAiApplyApplications = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ai-apply/applications'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAiApplyApplicationsParameterCursor, page_size: GetAiApplyApplicationsParameterPageSize, ids: GetAiApplyApplicationsParameterIds, job_posting_ids: GetAiApplyApplicationsParameterJobPostingIds }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: GetAiApplyApplicationsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAiApplyUnifiedApiJobs = typeof get_GetAiApplyUnifiedApiJobs;
export const get_GetAiApplyUnifiedApiJobs = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ai-apply/unified-api/jobs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAiApplyUnifiedApiJobsParameterCursor, page_size: GetAiApplyUnifiedApiJobsParameterPageSize, ids: GetAiApplyUnifiedApiJobsParameterIds, remote_ids: GetAiApplyUnifiedApiJobsParameterRemoteIds, job_codes: GetAiApplyUnifiedApiJobsParameterJobCodes, career_site_ids: GetAiApplyUnifiedApiJobsParameterCareerSiteIds }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: GetAiApplyUnifiedApiJobsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAiApplyUnifiedApiJobsJobIdApplications = typeof post_PostAiApplyUnifiedApiJobsJobIdApplications;
export const post_PostAiApplyUnifiedApiJobsJobIdApplications = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ai-apply/unified-api/jobs/{job_id}/applications'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ job_id: PostAiApplyUnifiedApiJobsJobIdApplicationsParameterJobId }).onUndeclaredKey("reject"), body: PostAiApplyUnifiedApiJobsJobIdApplicationsRequestBody },
  responses: { 200: PostAiApplyUnifiedApiJobsJobIdApplicationsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetAiApplyJobFeeds = typeof get_GetAiApplyJobFeeds;
export const get_GetAiApplyJobFeeds = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/ai-apply/job-feeds'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ cursor: GetAiApplyJobFeedsParameterCursor, page_size: GetAiApplyJobFeedsParameterPageSize, ids: GetAiApplyJobFeedsParameterIds }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: GetAiApplyJobFeedsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAiApplyJobFeeds = typeof post_PostAiApplyJobFeeds;
export const post_PostAiApplyJobFeeds = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ai-apply/job-feeds'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: PostAiApplyJobFeedsRequestBody },
  responses: { 200: PostAiApplyJobFeedsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostConnectCreateLink = typeof post_PostConnectCreateLink;
export const post_PostConnectCreateLink = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/connect/create-link'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: PostConnectCreateLinkRequestBody },
  responses: { 200: PostConnectCreateLinkPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetConnectIntegrationByTokenToken = typeof get_GetConnectIntegrationByTokenToken;
export const get_GetConnectIntegrationByTokenToken = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/connect/integration-by-token/{token}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ token: GetConnectIntegrationByTokenTokenParameterToken }).onUndeclaredKey("reject") },
  responses: { 200: GetConnectIntegrationByTokenTokenPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostConnectActivateIntegration = typeof post_PostConnectActivateIntegration;
export const post_PostConnectActivateIntegration = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/connect/activate-integration'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: PostConnectActivateIntegrationRequestBody },
  responses: { 200: PostConnectActivateIntegrationPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetCustomDatevSystemInformation = typeof get_GetCustomDatevSystemInformation;
export const get_GetCustomDatevSystemInformation = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/custom/datev/system-information'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetCustomDatevSystemInformationPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostCustomDatevPassthrough = typeof post_PostCustomDatevPassthrough;
export const post_PostCustomDatevPassthrough = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/custom/datev/passthrough'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostCustomDatevPassthroughRequestBody },
  responses: { 200: PostCustomDatevPassthroughPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetCustomDatevCheckEauPermission = typeof get_GetCustomDatevCheckEauPermission;
export const get_GetCustomDatevCheckEauPermission = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/custom/datev/check-eau-permission'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetCustomDatevCheckEauPermissionPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetCustomDatevEauRequestsEauId = typeof get_GetCustomDatevEauRequestsEauId;
export const get_GetCustomDatevEauRequestsEauId = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/custom/datev/eau-requests/{eau_id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ eau_id: GetCustomDatevEauRequestsEauIdParameterEauId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetCustomDatevEauRequestsEauIdPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetCustomDatevCheckDocumentPermission = typeof get_GetCustomDatevCheckDocumentPermission;
export const get_GetCustomDatevCheckDocumentPermission = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/custom/datev/check-document-permission'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetCustomDatevCheckDocumentPermissionPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetCustomDatevAvailableDocuments = typeof get_GetCustomDatevAvailableDocuments;
export const get_GetCustomDatevAvailableDocuments = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/custom/datev/available-documents'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ period: GetCustomDatevAvailableDocumentsParameterPeriod }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetCustomDatevAvailableDocumentsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostCustomDatevDownloadDocument = typeof post_PostCustomDatevDownloadDocument;
export const post_PostCustomDatevDownloadDocument = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/custom/datev/download-document'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostCustomDatevDownloadDocumentRequestBody },
  responses: { 200: PostCustomDatevDownloadDocumentPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostCustomDatevEmployeesEmployeeIdDownloadDocument = typeof post_PostCustomDatevEmployeesEmployeeIdDownloadDocument;
export const post_PostCustomDatevEmployeesEmployeeIdDownloadDocument = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/custom/datev/employees/{employee_id}/download-document'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ employee_id: PostCustomDatevEmployeesEmployeeIdDownloadDocumentParameterEmployeeId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostCustomDatevEmployeesEmployeeIdDownloadDocumentRequestBody },
  responses: { 200: PostCustomDatevEmployeesEmployeeIdDownloadDocumentPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostCustomDatevEmployeesEmployeeIdEauRequests = typeof post_PostCustomDatevEmployeesEmployeeIdEauRequests;
export const post_PostCustomDatevEmployeesEmployeeIdEauRequests = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/custom/datev/employees/{employee_id}/eau-requests'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ employee_id: PostCustomDatevEmployeesEmployeeIdEauRequestsParameterEmployeeId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostCustomDatevEmployeesEmployeeIdEauRequestsRequestBody },
  responses: { 200: PostCustomDatevEmployeesEmployeeIdEauRequestsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type put_PutCustomDatevEmployeesEmployeeIdPreparePayroll = typeof put_PutCustomDatevEmployeesEmployeeIdPreparePayroll;
export const put_PutCustomDatevEmployeesEmployeeIdPreparePayroll = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/custom/datev/employees/{employee_id}/prepare-payroll'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ employee_id: PutCustomDatevEmployeesEmployeeIdPreparePayrollParameterEmployeeId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PutCustomDatevEmployeesEmployeeIdPreparePayrollRequestBody },
  responses: { 200: PutCustomDatevEmployeesEmployeeIdPreparePayrollPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type put_PutCustomDatevEmployeesEmployeeIdCompensations = typeof put_PutCustomDatevEmployeesEmployeeIdCompensations;
export const put_PutCustomDatevEmployeesEmployeeIdCompensations = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/custom/datev/employees/{employee_id}/compensations'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ employee_id: PutCustomDatevEmployeesEmployeeIdCompensationsParameterEmployeeId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PutCustomDatevEmployeesEmployeeIdCompensationsRequestBody },
  responses: { 200: PutCustomDatevEmployeesEmployeeIdCompensationsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetCustomDatevCheckWritePermission = typeof get_GetCustomDatevCheckWritePermission;
export const get_GetCustomDatevCheckWritePermission = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/custom/datev/check-write-permission'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetCustomDatevCheckWritePermissionPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type get_GetCustomDatevDataPushes = typeof get_GetCustomDatevDataPushes;
export const get_GetCustomDatevDataPushes = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/custom/datev/data-pushes'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: GetCustomDatevDataPushesPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostCustomDatevPushDataGeneral = typeof post_PostCustomDatevPushDataGeneral;
export const post_PostCustomDatevPushDataGeneral = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/custom/datev/push-data/general'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostCustomDatevPushDataGeneralRequestBody },
  responses: { 200: PostCustomDatevPushDataGeneralPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostCustomDatevPushDataPayroll = typeof post_PostCustomDatevPushDataPayroll;
export const post_PostCustomDatevPushDataPayroll = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/custom/datev/push-data/payroll'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostCustomDatevPushDataPayrollRequestBody },
  responses: { 200: PostCustomDatevPushDataPayrollPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostCustomSilaeEmployeesEmployeeIdPayrollSupplements = typeof post_PostCustomSilaeEmployeesEmployeeIdPayrollSupplements;
export const post_PostCustomSilaeEmployeesEmployeeIdPayrollSupplements = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/custom/silae/employees/{employee_id}/payroll-supplements'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ employee_id: PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsParameterEmployeeId }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Integration-Id": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsRequestBody },
  responses: { 200: PostCustomSilaeEmployeesEmployeeIdPayrollSupplementsPositiveResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
};

export type post_PostAiApplyJobFeedsBulkImport = typeof post_PostAiApplyJobFeedsBulkImport;
export const post_PostAiApplyJobFeedsBulkImport = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/ai-apply/job-feeds/{job_feed_id}/bulk-import'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ job_feed_id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type("string") },
  responses: { 200: BulkImportResponse, default: /* @__PURE__ */ type({ status: /* @__PURE__ */ type("'error'"), error: /* @__PURE__ */ type({ code: /* @__PURE__ */ type.enumerated("PLATFORM.RATE_LIMIT_EXCEEDED", "PLATFORM.CONCURRENCY_LIMIT_EXCEEDED", "PLATFORM.INTEGRATION_NOT_FOUND", "PLATFORM.INPUT_INVALID", "PLATFORM.UNKNOWN_ERROR", "PLATFORM.IP_NOT_WHITELISTED", "PLATFORM.AUTHENTICATION_INVALID", "PLATFORM.TASK_TIMED_OUT", "REMOTE.SERVICE_UNAVAILABLE", "REMOTE.RATE_LIMIT_EXCEEDED", "REMOTE.INPUT_INVALID", "REMOTE.UNKNOWN_HTTP_ERROR", "AI_APPLY.JOB_FEED_IMPORT_ALREADY_RUNNING", "AI_APPLY.JOB_FEED_IMPORT_TIMED_OUT").or(/* @__PURE__ */ type("null")), title: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), message: /* @__PURE__ */ type("string"), log_url: /* @__PURE__ */ type("string.url").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject") }).onUndeclaredKey("reject") },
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
export type InferSchemaValue<T> = T extends { infer: infer O } ? O : T extends (...args: never[]) => unknown ? T : T extends object ? { [K in keyof T]: InferSchemaValue<T[K]> } : T;
type InferSchemaInputRaw<T> = T extends { inferIn: infer I } ? I : T extends (...args: never[]) => unknown ? T : T extends object ? { [K in keyof T]: InferSchemaInputRaw<T[K]> } : T;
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
  return (() => { const out = (schema as (data: unknown) => unknown)(value); if (out instanceof type.errors) throw out; return out; })();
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

  