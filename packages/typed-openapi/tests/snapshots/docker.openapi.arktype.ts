
  import { type } from "arktype";

// <Schemas>
export const Port = /* @__PURE__ */ type({ "IP?": /* @__PURE__ */ type("string"), PrivatePort: /* @__PURE__ */ type("number.integer"), "PublicPort?": /* @__PURE__ */ type("number.integer"), Type: /* @__PURE__ */ type.enumerated("tcp", "udp", "sctp") }).onUndeclaredKey("reject");
export type Port = typeof Port.infer;

export const MountPoint = /* @__PURE__ */ type({ Type: /* @__PURE__ */ type.enumerated("bind", "volume", "tmpfs", "npipe", "cluster"), Name: /* @__PURE__ */ type("string"), Source: /* @__PURE__ */ type("string"), Destination: /* @__PURE__ */ type("string"), Driver: /* @__PURE__ */ type("string"), Mode: /* @__PURE__ */ type("string"), RW: /* @__PURE__ */ type("boolean"), Propagation: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type MountPoint = typeof MountPoint.infer;

export const DeviceMapping = /* @__PURE__ */ type({ PathOnHost: /* @__PURE__ */ type("string"), PathInContainer: /* @__PURE__ */ type("string"), CgroupPermissions: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type DeviceMapping = typeof DeviceMapping.infer;

export const DeviceRequest = /* @__PURE__ */ type({ Driver: /* @__PURE__ */ type("string"), Count: /* @__PURE__ */ type("number.integer"), DeviceIDs: /* @__PURE__ */ type("string").array(), Capabilities: /* @__PURE__ */ type("string").array().array(), Options: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject");
export type DeviceRequest = typeof DeviceRequest.infer;

export const ThrottleDevice = /* @__PURE__ */ type({ Path: /* @__PURE__ */ type("string"), Rate: /* @__PURE__ */ type("number.integer >= 0") }).partial().onUndeclaredKey("reject");
export type ThrottleDevice = typeof ThrottleDevice.infer;

export const Mount = /* @__PURE__ */ type({ Target: /* @__PURE__ */ type("string"), Source: /* @__PURE__ */ type("string"), Type: /* @__PURE__ */ type.enumerated("bind", "volume", "tmpfs", "npipe", "cluster"), ReadOnly: /* @__PURE__ */ type("boolean"), Consistency: /* @__PURE__ */ type("string"), BindOptions: /* @__PURE__ */ type({ Propagation: /* @__PURE__ */ type.enumerated("private", "rprivate", "shared", "rshared", "slave", "rslave"), NonRecursive: "boolean = false", CreateMountpoint: "boolean = false" }).partial().onUndeclaredKey("reject"), VolumeOptions: /* @__PURE__ */ type({ NoCopy: "boolean = false", Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), DriverConfig: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Options: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject"), TmpfsOptions: /* @__PURE__ */ type({ SizeBytes: /* @__PURE__ */ type("number.integer"), Mode: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type Mount = typeof Mount.infer;

export const RestartPolicy = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type.enumerated("", "no", "always", "unless-stopped", "on-failure"), MaximumRetryCount: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject");
export type RestartPolicy = typeof RestartPolicy.infer;

export const Resources = /* @__PURE__ */ type({ CpuShares: /* @__PURE__ */ type("number.integer"), Memory: "number.integer = 0", CgroupParent: /* @__PURE__ */ type("string"), BlkioWeight: /* @__PURE__ */ type("0 <= number.integer <= 1000"), BlkioWeightDevice: /* @__PURE__ */ type({ Path: /* @__PURE__ */ type("string"), Weight: /* @__PURE__ */ type("number.integer >= 0") }).partial().onUndeclaredKey("reject").array(), BlkioDeviceReadBps: /* @__PURE__ */ ThrottleDevice.array(), BlkioDeviceWriteBps: /* @__PURE__ */ ThrottleDevice.array(), BlkioDeviceReadIOps: /* @__PURE__ */ ThrottleDevice.array(), BlkioDeviceWriteIOps: /* @__PURE__ */ ThrottleDevice.array(), CpuPeriod: /* @__PURE__ */ type("number.integer"), CpuQuota: /* @__PURE__ */ type("number.integer"), CpuRealtimePeriod: /* @__PURE__ */ type("number.integer"), CpuRealtimeRuntime: /* @__PURE__ */ type("number.integer"), CpusetCpus: /* @__PURE__ */ type("string"), CpusetMems: /* @__PURE__ */ type("string"), Devices: /* @__PURE__ */ DeviceMapping.array(), DeviceCgroupRules: /* @__PURE__ */ type("string").array(), DeviceRequests: /* @__PURE__ */ DeviceRequest.array(), KernelMemoryTCP: /* @__PURE__ */ type("number.integer"), MemoryReservation: /* @__PURE__ */ type("number.integer"), MemorySwap: /* @__PURE__ */ type("number.integer"), MemorySwappiness: /* @__PURE__ */ type("0 <= number.integer <= 100"), NanoCpus: /* @__PURE__ */ type("number.integer"), OomKillDisable: /* @__PURE__ */ type("boolean"), Init: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), PidsLimit: /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), Ulimits: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Soft: /* @__PURE__ */ type("number.integer"), Hard: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject").array(), CpuCount: /* @__PURE__ */ type("number.integer"), CpuPercent: /* @__PURE__ */ type("number.integer"), IOMaximumIOps: /* @__PURE__ */ type("number.integer"), IOMaximumBandwidth: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject");
export type Resources = typeof Resources.infer;

export const Limit = /* @__PURE__ */ type({ NanoCPUs: /* @__PURE__ */ type("number.integer"), MemoryBytes: /* @__PURE__ */ type("number.integer"), Pids: "number.integer = 0" }).partial().onUndeclaredKey("reject");
export type Limit = typeof Limit.infer;

export const GenericResources = /* @__PURE__ */ type({ NamedResourceSpec: /* @__PURE__ */ type({ Kind: /* @__PURE__ */ type("string"), Value: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject"), DiscreteResourceSpec: /* @__PURE__ */ type({ Kind: /* @__PURE__ */ type("string"), Value: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject").array();
export type GenericResources = typeof GenericResources.infer;

export const ResourceObject = /* @__PURE__ */ type({ NanoCPUs: /* @__PURE__ */ type("number.integer"), MemoryBytes: /* @__PURE__ */ type("number.integer"), GenericResources: GenericResources }).partial().onUndeclaredKey("reject");
export type ResourceObject = typeof ResourceObject.infer;

export const HealthConfig = /* @__PURE__ */ type({ Test: /* @__PURE__ */ type("string").array(), Interval: /* @__PURE__ */ type("number.integer"), Timeout: /* @__PURE__ */ type("number.integer"), Retries: /* @__PURE__ */ type("number.integer"), StartPeriod: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject");
export type HealthConfig = typeof HealthConfig.infer;

export const HealthcheckResult = /* @__PURE__ */ type({ Start: /* @__PURE__ */ type("string.date"), End: /* @__PURE__ */ type("string"), ExitCode: /* @__PURE__ */ type("number.integer"), Output: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null"));
export type HealthcheckResult = typeof HealthcheckResult.infer;

export const Health = /* @__PURE__ */ type({ Status: /* @__PURE__ */ type.enumerated("none", "starting", "healthy", "unhealthy"), FailingStreak: /* @__PURE__ */ type("number.integer"), Log: /* @__PURE__ */ HealthcheckResult.array() }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null"));
export type Health = typeof Health.infer;

export const PortBinding = /* @__PURE__ */ type({ HostIp: /* @__PURE__ */ type("string"), HostPort: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type PortBinding = typeof PortBinding.infer;

export const PortMap = /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ PortBinding.array().or(/* @__PURE__ */ type("null")) });
export type PortMap = typeof PortMap.infer;

export const HostConfig = /* @__PURE__ */ Resources.onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ Binds: /* @__PURE__ */ type("string").array(), ContainerIDFile: /* @__PURE__ */ type("string"), LogConfig: /* @__PURE__ */ type({ Type: /* @__PURE__ */ type.enumerated("json-file", "syslog", "journald", "gelf", "fluentd", "awslogs", "splunk", "etwlogs", "none"), Config: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject"), NetworkMode: /* @__PURE__ */ type("string"), PortBindings: PortMap, RestartPolicy: RestartPolicy, AutoRemove: /* @__PURE__ */ type("boolean"), VolumeDriver: /* @__PURE__ */ type("string"), VolumesFrom: /* @__PURE__ */ type("string").array(), Mounts: /* @__PURE__ */ Mount.array(), ConsoleSize: /* @__PURE__ */ type("number.integer >= 0").array().atLeastLength(2).atMostLength(2).or(/* @__PURE__ */ type("null")), Annotations: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), CapAdd: /* @__PURE__ */ type("string").array(), CapDrop: /* @__PURE__ */ type("string").array(), CgroupnsMode: /* @__PURE__ */ type.enumerated("private", "host"), Dns: /* @__PURE__ */ type("string").array(), DnsOptions: /* @__PURE__ */ type("string").array(), DnsSearch: /* @__PURE__ */ type("string").array(), ExtraHosts: /* @__PURE__ */ type("string").array(), GroupAdd: /* @__PURE__ */ type("string").array(), IpcMode: /* @__PURE__ */ type("string"), Cgroup: /* @__PURE__ */ type("string"), Links: /* @__PURE__ */ type("string").array(), OomScoreAdj: /* @__PURE__ */ type("number.integer"), PidMode: /* @__PURE__ */ type("string"), Privileged: /* @__PURE__ */ type("boolean"), PublishAllPorts: /* @__PURE__ */ type("boolean"), ReadonlyRootfs: /* @__PURE__ */ type("boolean"), SecurityOpt: /* @__PURE__ */ type("string").array(), StorageOpt: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Tmpfs: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), UTSMode: /* @__PURE__ */ type("string"), UsernsMode: /* @__PURE__ */ type("string"), ShmSize: /* @__PURE__ */ type("number.integer >= 0"), Sysctls: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Runtime: /* @__PURE__ */ type("string"), Isolation: /* @__PURE__ */ type.enumerated("default", "process", "hyperv"), MaskedPaths: /* @__PURE__ */ type("string").array(), ReadonlyPaths: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject").onUndeclaredKey("ignore")).onUndeclaredKey("reject");
export type HostConfig = typeof HostConfig.infer;

export const ContainerConfig = /* @__PURE__ */ type({ Hostname: /* @__PURE__ */ type("string"), Domainname: /* @__PURE__ */ type("string"), User: /* @__PURE__ */ type("string"), AttachStdin: "boolean = false", AttachStdout: "boolean = true", AttachStderr: "boolean = true", ExposedPorts: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type({  }).partial().onUndeclaredKey("reject") }).or(/* @__PURE__ */ type("null")), Tty: "boolean = false", OpenStdin: "boolean = false", StdinOnce: "boolean = false", Env: /* @__PURE__ */ type("string").array(), Cmd: /* @__PURE__ */ type("string").array(), Healthcheck: HealthConfig, ArgsEscaped: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), Image: /* @__PURE__ */ type("string"), Volumes: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type({  }).partial().onUndeclaredKey("reject") }), WorkingDir: /* @__PURE__ */ type("string"), Entrypoint: /* @__PURE__ */ type("string").array(), NetworkDisabled: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), MacAddress: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), OnBuild: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), StopSignal: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), StopTimeout: /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), Shell: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")) }).partial().onUndeclaredKey("reject");
export type ContainerConfig = typeof ContainerConfig.infer;

export const EndpointIPAMConfig = /* @__PURE__ */ type({ IPv4Address: /* @__PURE__ */ type("string"), IPv6Address: /* @__PURE__ */ type("string"), LinkLocalIPs: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null"));
export type EndpointIPAMConfig = typeof EndpointIPAMConfig.infer;

export const EndpointSettings = /* @__PURE__ */ type({ IPAMConfig: EndpointIPAMConfig, Links: /* @__PURE__ */ type("string").array(), Aliases: /* @__PURE__ */ type("string").array(), NetworkID: /* @__PURE__ */ type("string"), EndpointID: /* @__PURE__ */ type("string"), Gateway: /* @__PURE__ */ type("string"), IPAddress: /* @__PURE__ */ type("string"), IPPrefixLen: /* @__PURE__ */ type("number.integer"), IPv6Gateway: /* @__PURE__ */ type("string"), GlobalIPv6Address: /* @__PURE__ */ type("string"), GlobalIPv6PrefixLen: /* @__PURE__ */ type("number.integer"), MacAddress: /* @__PURE__ */ type("string"), DriverOpts: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }).or(/* @__PURE__ */ type("null")) }).partial().onUndeclaredKey("reject");
export type EndpointSettings = typeof EndpointSettings.infer;

export const NetworkingConfig = /* @__PURE__ */ type({ EndpointsConfig: /* @__PURE__ */ type({ "[string]": EndpointSettings }) }).partial().onUndeclaredKey("reject");
export type NetworkingConfig = typeof NetworkingConfig.infer;

export const Address = /* @__PURE__ */ type({ Addr: /* @__PURE__ */ type("string"), PrefixLen: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject");
export type Address = typeof Address.infer;

export const NetworkSettings = /* @__PURE__ */ type({ Bridge: /* @__PURE__ */ type("string"), SandboxID: /* @__PURE__ */ type("string"), HairpinMode: /* @__PURE__ */ type("boolean"), LinkLocalIPv6Address: /* @__PURE__ */ type("string"), LinkLocalIPv6PrefixLen: /* @__PURE__ */ type("number.integer"), Ports: PortMap, SandboxKey: /* @__PURE__ */ type("string"), SecondaryIPAddresses: /* @__PURE__ */ Address.array().or(/* @__PURE__ */ type("null")), SecondaryIPv6Addresses: /* @__PURE__ */ Address.array().or(/* @__PURE__ */ type("null")), EndpointID: /* @__PURE__ */ type("string"), Gateway: /* @__PURE__ */ type("string"), GlobalIPv6Address: /* @__PURE__ */ type("string"), GlobalIPv6PrefixLen: /* @__PURE__ */ type("number.integer"), IPAddress: /* @__PURE__ */ type("string"), IPPrefixLen: /* @__PURE__ */ type("number.integer"), IPv6Gateway: /* @__PURE__ */ type("string"), MacAddress: /* @__PURE__ */ type("string"), Networks: /* @__PURE__ */ type({ "[string]": EndpointSettings }) }).partial().onUndeclaredKey("reject");
export type NetworkSettings = typeof NetworkSettings.infer;

export const GraphDriverData = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Data: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).onUndeclaredKey("reject");
export type GraphDriverData = typeof GraphDriverData.infer;

export const ChangeType = /* @__PURE__ */ type.enumerated(0, 1, 2);
export type ChangeType = typeof ChangeType.infer;

export const FilesystemChange = /* @__PURE__ */ type({ Path: /* @__PURE__ */ type("string"), Kind: ChangeType }).onUndeclaredKey("reject");
export type FilesystemChange = typeof FilesystemChange.infer;

export const ImageInspect = /* @__PURE__ */ type({ Id: /* @__PURE__ */ type("string"), RepoTags: /* @__PURE__ */ type("string").array(), RepoDigests: /* @__PURE__ */ type("string").array(), Parent: /* @__PURE__ */ type("string"), Comment: /* @__PURE__ */ type("string"), Created: /* @__PURE__ */ type("string"), Container: /* @__PURE__ */ type("string"), ContainerConfig: ContainerConfig, DockerVersion: /* @__PURE__ */ type("string"), Author: /* @__PURE__ */ type("string"), Config: ContainerConfig, Architecture: /* @__PURE__ */ type("string"), Variant: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), Os: /* @__PURE__ */ type("string"), OsVersion: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), Size: /* @__PURE__ */ type("number.integer"), VirtualSize: /* @__PURE__ */ type("number.integer"), GraphDriver: GraphDriverData, RootFS: /* @__PURE__ */ type({ Type: /* @__PURE__ */ type("string"), "Layers?": /* @__PURE__ */ type("string").array() }).onUndeclaredKey("reject"), Metadata: /* @__PURE__ */ type({ LastTagTime: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")) }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type ImageInspect = typeof ImageInspect.infer;

export const ImageSummary = /* @__PURE__ */ type({ Id: /* @__PURE__ */ type("string"), ParentId: /* @__PURE__ */ type("string"), RepoTags: /* @__PURE__ */ type("string").array(), RepoDigests: /* @__PURE__ */ type("string").array(), Created: /* @__PURE__ */ type("number.integer"), Size: /* @__PURE__ */ type("number.integer"), SharedSize: /* @__PURE__ */ type("number.integer"), "VirtualSize?": /* @__PURE__ */ type("number.integer"), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Containers: /* @__PURE__ */ type("number.integer") }).onUndeclaredKey("reject");
export type ImageSummary = typeof ImageSummary.infer;

export const AuthConfig = /* @__PURE__ */ type({ username: /* @__PURE__ */ type("string"), password: /* @__PURE__ */ type("string"), email: /* @__PURE__ */ type("string"), serveraddress: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type AuthConfig = typeof AuthConfig.infer;

export const ProcessConfig = /* @__PURE__ */ type({ privileged: /* @__PURE__ */ type("boolean"), user: /* @__PURE__ */ type("string"), tty: /* @__PURE__ */ type("boolean"), entrypoint: /* @__PURE__ */ type("string"), arguments: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject");
export type ProcessConfig = typeof ProcessConfig.infer;

export const ObjectVersion = /* @__PURE__ */ type({ Index: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject");
export type ObjectVersion = typeof ObjectVersion.infer;

export const Topology = /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") });
export type Topology = typeof Topology.infer;

export const ClusterVolumeSpec = /* @__PURE__ */ type({ Group: /* @__PURE__ */ type("string"), AccessMode: /* @__PURE__ */ type({ Scope: /* @__PURE__ */ type.enumerated("single", "multi"), Sharing: /* @__PURE__ */ type.enumerated("none", "readonly", "onewriter", "all"), MountVolume: /* @__PURE__ */ type({  }).partial().onUndeclaredKey("reject"), Secrets: /* @__PURE__ */ type({ Key: /* @__PURE__ */ type("string"), Secret: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").array(), AccessibilityRequirements: /* @__PURE__ */ type({ Requisite: /* @__PURE__ */ Topology.array(), Preferred: /* @__PURE__ */ Topology.array() }).partial().onUndeclaredKey("reject"), CapacityRange: /* @__PURE__ */ type({ RequiredBytes: /* @__PURE__ */ type("number.integer"), LimitBytes: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), Availability: /* @__PURE__ */ type.enumerated("active", "pause", "drain") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type ClusterVolumeSpec = typeof ClusterVolumeSpec.infer;

export const ClusterVolume = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Version: ObjectVersion, CreatedAt: /* @__PURE__ */ type("string"), UpdatedAt: /* @__PURE__ */ type("string"), Spec: ClusterVolumeSpec, Info: /* @__PURE__ */ type({ CapacityBytes: /* @__PURE__ */ type("number.integer"), VolumeContext: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), VolumeID: /* @__PURE__ */ type("string"), AccessibleTopology: /* @__PURE__ */ Topology.array() }).partial().onUndeclaredKey("reject"), PublishStatus: /* @__PURE__ */ type({ NodeID: /* @__PURE__ */ type("string"), State: /* @__PURE__ */ type.enumerated("pending-publish", "published", "pending-node-unpublish", "pending-controller-unpublish"), PublishContext: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject").array() }).partial().onUndeclaredKey("reject");
export type ClusterVolume = typeof ClusterVolume.infer;

export const Volume = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Driver: /* @__PURE__ */ type("string"), Mountpoint: /* @__PURE__ */ type("string"), "CreatedAt?": /* @__PURE__ */ type("string"), "Status?": /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type({  }).partial().onUndeclaredKey("reject") }), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Scope: /* @__PURE__ */ type.enumerated("local", "global"), "ClusterVolume?": ClusterVolume, Options: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), "UsageData?": /* @__PURE__ */ type({ Size: "number.integer = -1", RefCount: "number.integer = -1" }).onUndeclaredKey("reject").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject");
export type Volume = typeof Volume.infer;

export const VolumeCreateOptions = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Driver: "string = \"local\"", DriverOpts: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), ClusterVolumeSpec: ClusterVolumeSpec }).partial().onUndeclaredKey("reject");
export type VolumeCreateOptions = typeof VolumeCreateOptions.infer;

export const VolumeListResponse = /* @__PURE__ */ type({ Volumes: /* @__PURE__ */ Volume.array(), Warnings: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject");
export type VolumeListResponse = typeof VolumeListResponse.infer;

export const IPAMConfig = /* @__PURE__ */ type({ Subnet: /* @__PURE__ */ type("string"), IPRange: /* @__PURE__ */ type("string"), Gateway: /* @__PURE__ */ type("string"), AuxiliaryAddresses: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject");
export type IPAMConfig = typeof IPAMConfig.infer;

export const IPAM = /* @__PURE__ */ type({ Driver: "string = \"default\"", Config: /* @__PURE__ */ IPAMConfig.array(), Options: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject");
export type IPAM = typeof IPAM.infer;

export const NetworkContainer = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), EndpointID: /* @__PURE__ */ type("string"), MacAddress: /* @__PURE__ */ type("string"), IPv4Address: /* @__PURE__ */ type("string"), IPv6Address: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type NetworkContainer = typeof NetworkContainer.infer;

export const Network = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Id: /* @__PURE__ */ type("string"), Created: /* @__PURE__ */ type("string"), Scope: /* @__PURE__ */ type("string"), Driver: /* @__PURE__ */ type("string"), EnableIPv6: /* @__PURE__ */ type("boolean"), IPAM: IPAM, Internal: /* @__PURE__ */ type("boolean"), Attachable: /* @__PURE__ */ type("boolean"), Ingress: /* @__PURE__ */ type("boolean"), Containers: /* @__PURE__ */ type({ "[string]": NetworkContainer }), Options: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject");
export type Network = typeof Network.infer;

export const ErrorDetail = /* @__PURE__ */ type({ code: /* @__PURE__ */ type("number.integer"), message: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type ErrorDetail = typeof ErrorDetail.infer;

export const ProgressDetail = /* @__PURE__ */ type({ current: /* @__PURE__ */ type("number.integer"), total: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject");
export type ProgressDetail = typeof ProgressDetail.infer;

export const ImageID = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type ImageID = typeof ImageID.infer;

export const BuildInfo = /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), stream: /* @__PURE__ */ type("string"), error: /* @__PURE__ */ type("string"), errorDetail: ErrorDetail, status: /* @__PURE__ */ type("string"), progress: /* @__PURE__ */ type("string"), progressDetail: ProgressDetail, aux: ImageID }).partial().onUndeclaredKey("reject");
export type BuildInfo = typeof BuildInfo.infer;

export const BuildCache = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Parent: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), Parents: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), Type: /* @__PURE__ */ type.enumerated("internal", "frontend", "source.local", "source.git.checkout", "exec.cachemount", "regular"), Description: /* @__PURE__ */ type("string"), InUse: /* @__PURE__ */ type("boolean"), Shared: /* @__PURE__ */ type("boolean"), Size: /* @__PURE__ */ type("number.integer"), CreatedAt: /* @__PURE__ */ type("string"), LastUsedAt: /* @__PURE__ */ type("string").or(/* @__PURE__ */ type("null")), UsageCount: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject");
export type BuildCache = typeof BuildCache.infer;

export const CreateImageInfo = /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string"), error: /* @__PURE__ */ type("string"), errorDetail: ErrorDetail, status: /* @__PURE__ */ type("string"), progress: /* @__PURE__ */ type("string"), progressDetail: ProgressDetail }).partial().onUndeclaredKey("reject");
export type CreateImageInfo = typeof CreateImageInfo.infer;

export const PushImageInfo = /* @__PURE__ */ type({ error: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type("string"), progress: /* @__PURE__ */ type("string"), progressDetail: ProgressDetail }).partial().onUndeclaredKey("reject");
export type PushImageInfo = typeof PushImageInfo.infer;

export const ErrorResponse = /* @__PURE__ */ type({ message: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject");
export type ErrorResponse = typeof ErrorResponse.infer;

export const IdResponse = /* @__PURE__ */ type({ Id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject");
export type IdResponse = typeof IdResponse.infer;

export const PluginMount = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Description: /* @__PURE__ */ type("string"), Settable: /* @__PURE__ */ type("string").array(), Source: /* @__PURE__ */ type("string"), Destination: /* @__PURE__ */ type("string"), Type: /* @__PURE__ */ type("string"), Options: /* @__PURE__ */ type("string").array() }).onUndeclaredKey("reject");
export type PluginMount = typeof PluginMount.infer;

export const PluginDevice = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Description: /* @__PURE__ */ type("string"), Settable: /* @__PURE__ */ type("string").array(), Path: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject");
export type PluginDevice = typeof PluginDevice.infer;

export const PluginEnv = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Description: /* @__PURE__ */ type("string"), Settable: /* @__PURE__ */ type("string").array(), Value: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject");
export type PluginEnv = typeof PluginEnv.infer;

export const PluginInterfaceType = /* @__PURE__ */ type({ Prefix: /* @__PURE__ */ type("string"), Capability: /* @__PURE__ */ type("string"), Version: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject");
export type PluginInterfaceType = typeof PluginInterfaceType.infer;

export const PluginPrivilege = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Description: /* @__PURE__ */ type("string"), Value: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject");
export type PluginPrivilege = typeof PluginPrivilege.infer;

export const Plugin = /* @__PURE__ */ type({ "Id?": /* @__PURE__ */ type("string"), Name: /* @__PURE__ */ type("string"), Enabled: /* @__PURE__ */ type("boolean"), Settings: /* @__PURE__ */ type({ Mounts: /* @__PURE__ */ PluginMount.array(), Env: /* @__PURE__ */ type("string").array(), Args: /* @__PURE__ */ type("string").array(), Devices: /* @__PURE__ */ PluginDevice.array() }).onUndeclaredKey("reject"), "PluginReference?": /* @__PURE__ */ type("string"), Config: /* @__PURE__ */ type({ "DockerVersion?": /* @__PURE__ */ type("string"), Description: /* @__PURE__ */ type("string"), Documentation: /* @__PURE__ */ type("string"), Interface: /* @__PURE__ */ type({ Types: /* @__PURE__ */ PluginInterfaceType.array(), Socket: /* @__PURE__ */ type("string"), "ProtocolScheme?": /* @__PURE__ */ type.enumerated("", "moby.plugins.http/v1") }).onUndeclaredKey("reject"), Entrypoint: /* @__PURE__ */ type("string").array(), WorkDir: /* @__PURE__ */ type("string"), "User?": /* @__PURE__ */ type({ UID: /* @__PURE__ */ type("number.integer"), GID: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), Network: /* @__PURE__ */ type({ Type: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), Linux: /* @__PURE__ */ type({ Capabilities: /* @__PURE__ */ type("string").array(), AllowAllDevices: /* @__PURE__ */ type("boolean"), Devices: /* @__PURE__ */ PluginDevice.array() }).onUndeclaredKey("reject"), PropagatedMount: /* @__PURE__ */ type("string"), IpcHost: /* @__PURE__ */ type("boolean"), PidHost: /* @__PURE__ */ type("boolean"), Mounts: /* @__PURE__ */ PluginMount.array(), Env: /* @__PURE__ */ PluginEnv.array(), Args: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Description: /* @__PURE__ */ type("string"), Settable: /* @__PURE__ */ type("string").array(), Value: /* @__PURE__ */ type("string").array() }).onUndeclaredKey("reject"), "rootfs?": /* @__PURE__ */ type({ type: /* @__PURE__ */ type("string"), diff_ids: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject") }).onUndeclaredKey("reject") }).onUndeclaredKey("reject");
export type Plugin = typeof Plugin.infer;

export const NodeSpec = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Role: /* @__PURE__ */ type.enumerated("worker", "manager"), Availability: /* @__PURE__ */ type.enumerated("active", "pause", "drain") }).partial().onUndeclaredKey("reject");
export type NodeSpec = typeof NodeSpec.infer;

export const Platform = /* @__PURE__ */ type({ Architecture: /* @__PURE__ */ type("string"), OS: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type Platform = typeof Platform.infer;

export const EngineDescription = /* @__PURE__ */ type({ EngineVersion: /* @__PURE__ */ type("string"), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Plugins: /* @__PURE__ */ type({ Type: /* @__PURE__ */ type("string"), Name: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").array() }).partial().onUndeclaredKey("reject");
export type EngineDescription = typeof EngineDescription.infer;

export const TLSInfo = /* @__PURE__ */ type({ TrustRoot: /* @__PURE__ */ type("string"), CertIssuerSubject: /* @__PURE__ */ type("string"), CertIssuerPublicKey: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type TLSInfo = typeof TLSInfo.infer;

export const NodeDescription = /* @__PURE__ */ type({ Hostname: /* @__PURE__ */ type("string"), Platform: Platform, Resources: ResourceObject, Engine: EngineDescription, TLSInfo: TLSInfo }).partial().onUndeclaredKey("reject");
export type NodeDescription = typeof NodeDescription.infer;

export const NodeState = /* @__PURE__ */ type.enumerated("unknown", "down", "ready", "disconnected");
export type NodeState = typeof NodeState.infer;

export const NodeStatus = /* @__PURE__ */ type({ State: NodeState, Message: /* @__PURE__ */ type("string"), Addr: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type NodeStatus = typeof NodeStatus.infer;

export const Reachability = /* @__PURE__ */ type.enumerated("unknown", "unreachable", "reachable");
export type Reachability = typeof Reachability.infer;

export const ManagerStatus = /* @__PURE__ */ type({ Leader: "boolean = false", Reachability: Reachability, Addr: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null"));
export type ManagerStatus = typeof ManagerStatus.infer;

export const Node = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Version: ObjectVersion, CreatedAt: /* @__PURE__ */ type("string"), UpdatedAt: /* @__PURE__ */ type("string"), Spec: NodeSpec, Description: NodeDescription, Status: NodeStatus, ManagerStatus: ManagerStatus }).partial().onUndeclaredKey("reject");
export type Node = typeof Node.infer;

export const SwarmSpec = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Orchestration: /* @__PURE__ */ type({ TaskHistoryRetentionLimit: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null")), Raft: /* @__PURE__ */ type({ SnapshotInterval: /* @__PURE__ */ type("number.integer"), KeepOldSnapshots: /* @__PURE__ */ type("number.integer"), LogEntriesForSlowFollowers: /* @__PURE__ */ type("number.integer"), ElectionTick: /* @__PURE__ */ type("number.integer"), HeartbeatTick: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), Dispatcher: /* @__PURE__ */ type({ HeartbeatPeriod: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null")), CAConfig: /* @__PURE__ */ type({ NodeCertExpiry: /* @__PURE__ */ type("number.integer"), ExternalCAs: /* @__PURE__ */ type({ Protocol: "'cfssl' = \"cfssl\"", URL: /* @__PURE__ */ type("string"), Options: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), CACert: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").array(), SigningCACert: /* @__PURE__ */ type("string"), SigningCAKey: /* @__PURE__ */ type("string"), ForceRotate: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null")), EncryptionConfig: /* @__PURE__ */ type({ AutoLockManagers: /* @__PURE__ */ type("boolean") }).partial().onUndeclaredKey("reject"), TaskDefaults: /* @__PURE__ */ type({ LogDriver: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Options: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type SwarmSpec = typeof SwarmSpec.infer;

export const ClusterInfo = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Version: ObjectVersion, CreatedAt: /* @__PURE__ */ type("string"), UpdatedAt: /* @__PURE__ */ type("string"), Spec: SwarmSpec, TLSInfo: TLSInfo, RootRotationInProgress: /* @__PURE__ */ type("boolean"), DataPathPort: /* @__PURE__ */ type("number.integer"), DefaultAddrPool: /* @__PURE__ */ type("string").array(), SubnetSize: /* @__PURE__ */ type("number.integer <= 29") }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null"));
export type ClusterInfo = typeof ClusterInfo.infer;

export const JoinTokens = /* @__PURE__ */ type({ Worker: /* @__PURE__ */ type("string"), Manager: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type JoinTokens = typeof JoinTokens.infer;

export const Swarm = /* @__PURE__ */ ClusterInfo.onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ JoinTokens: JoinTokens }).partial().onUndeclaredKey("reject").onUndeclaredKey("ignore")).onUndeclaredKey("reject");
export type Swarm = typeof Swarm.infer;

export const NetworkAttachmentConfig = /* @__PURE__ */ type({ Target: /* @__PURE__ */ type("string"), Aliases: /* @__PURE__ */ type("string").array(), DriverOpts: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject");
export type NetworkAttachmentConfig = typeof NetworkAttachmentConfig.infer;

export const TaskSpec = /* @__PURE__ */ type({ PluginSpec: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Remote: /* @__PURE__ */ type("string"), Disabled: /* @__PURE__ */ type("boolean"), PluginPrivilege: /* @__PURE__ */ PluginPrivilege.array() }).partial().onUndeclaredKey("reject"), ContainerSpec: /* @__PURE__ */ type({ Image: /* @__PURE__ */ type("string"), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Command: /* @__PURE__ */ type("string").array(), Args: /* @__PURE__ */ type("string").array(), Hostname: /* @__PURE__ */ type("string"), Env: /* @__PURE__ */ type("string").array(), Dir: /* @__PURE__ */ type("string"), User: /* @__PURE__ */ type("string"), Groups: /* @__PURE__ */ type("string").array(), Privileges: /* @__PURE__ */ type({ CredentialSpec: /* @__PURE__ */ type({ Config: /* @__PURE__ */ type("string"), File: /* @__PURE__ */ type("string"), Registry: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject"), SELinuxContext: /* @__PURE__ */ type({ Disable: /* @__PURE__ */ type("boolean"), User: /* @__PURE__ */ type("string"), Role: /* @__PURE__ */ type("string"), Type: /* @__PURE__ */ type("string"), Level: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject"), TTY: /* @__PURE__ */ type("boolean"), OpenStdin: /* @__PURE__ */ type("boolean"), ReadOnly: /* @__PURE__ */ type("boolean"), Mounts: /* @__PURE__ */ Mount.array(), StopSignal: /* @__PURE__ */ type("string"), StopGracePeriod: /* @__PURE__ */ type("number.integer"), HealthCheck: HealthConfig, Hosts: /* @__PURE__ */ type("string").array(), DNSConfig: /* @__PURE__ */ type({ Nameservers: /* @__PURE__ */ type("string").array(), Search: /* @__PURE__ */ type("string").array(), Options: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject"), Secrets: /* @__PURE__ */ type({ File: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), UID: /* @__PURE__ */ type("string"), GID: /* @__PURE__ */ type("string"), Mode: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), SecretID: /* @__PURE__ */ type("string"), SecretName: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").array(), Configs: /* @__PURE__ */ type({ File: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), UID: /* @__PURE__ */ type("string"), GID: /* @__PURE__ */ type("string"), Mode: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), Runtime: /* @__PURE__ */ type({  }).partial().onUndeclaredKey("reject"), ConfigID: /* @__PURE__ */ type("string"), ConfigName: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").array(), Isolation: /* @__PURE__ */ type.enumerated("default", "process", "hyperv"), Init: /* @__PURE__ */ type("boolean").or(/* @__PURE__ */ type("null")), Sysctls: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), CapabilityAdd: /* @__PURE__ */ type("string").array(), CapabilityDrop: /* @__PURE__ */ type("string").array(), Ulimits: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Soft: /* @__PURE__ */ type("number.integer"), Hard: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject").array() }).partial().onUndeclaredKey("reject"), NetworkAttachmentSpec: /* @__PURE__ */ type({ ContainerID: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject"), Resources: /* @__PURE__ */ type({ Limits: Limit, Reservations: ResourceObject }).partial().onUndeclaredKey("reject"), RestartPolicy: /* @__PURE__ */ type({ Condition: /* @__PURE__ */ type.enumerated("none", "on-failure", "any"), Delay: /* @__PURE__ */ type("number.integer"), MaxAttempts: "number.integer = 0", Window: "number.integer = 0" }).partial().onUndeclaredKey("reject"), Placement: /* @__PURE__ */ type({ Constraints: /* @__PURE__ */ type("string").array(), Preferences: /* @__PURE__ */ type({ Spread: /* @__PURE__ */ type({ SpreadDescriptor: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject").array(), MaxReplicas: "number.integer = 0", Platforms: /* @__PURE__ */ Platform.array() }).partial().onUndeclaredKey("reject"), ForceUpdate: /* @__PURE__ */ type("number.integer"), Runtime: /* @__PURE__ */ type("string"), Networks: /* @__PURE__ */ NetworkAttachmentConfig.array(), LogDriver: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Options: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type TaskSpec = typeof TaskSpec.infer;

export const TaskState = /* @__PURE__ */ type.enumerated("new", "allocated", "pending", "assigned", "accepted", "preparing", "ready", "starting", "running", "complete", "shutdown", "failed", "rejected", "remove", "orphaned");
export type TaskState = typeof TaskState.infer;

export const Task = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Version: ObjectVersion, CreatedAt: /* @__PURE__ */ type("string"), UpdatedAt: /* @__PURE__ */ type("string"), Name: /* @__PURE__ */ type("string"), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Spec: TaskSpec, ServiceID: /* @__PURE__ */ type("string"), Slot: /* @__PURE__ */ type("number.integer"), NodeID: /* @__PURE__ */ type("string"), AssignedGenericResources: GenericResources, Status: /* @__PURE__ */ type({ Timestamp: /* @__PURE__ */ type("string"), State: TaskState, Message: /* @__PURE__ */ type("string"), Err: /* @__PURE__ */ type("string"), ContainerStatus: /* @__PURE__ */ type({ ContainerID: /* @__PURE__ */ type("string"), PID: /* @__PURE__ */ type("number.integer"), ExitCode: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject"), DesiredState: TaskState, JobIteration: ObjectVersion }).partial().onUndeclaredKey("reject");
export type Task = typeof Task.infer;

export const EndpointPortConfig = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Protocol: /* @__PURE__ */ type.enumerated("tcp", "udp", "sctp"), TargetPort: /* @__PURE__ */ type("number.integer"), PublishedPort: /* @__PURE__ */ type("number.integer"), PublishMode: /* @__PURE__ */ type.enumerated("ingress", "host") }).partial().onUndeclaredKey("reject");
export type EndpointPortConfig = typeof EndpointPortConfig.infer;

export const EndpointSpec = /* @__PURE__ */ type({ Mode: /* @__PURE__ */ type.enumerated("vip", "dnsrr"), Ports: /* @__PURE__ */ EndpointPortConfig.array() }).partial().onUndeclaredKey("reject");
export type EndpointSpec = typeof EndpointSpec.infer;

export const ServiceSpec = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), TaskTemplate: TaskSpec, Mode: /* @__PURE__ */ type({ Replicated: /* @__PURE__ */ type({ Replicas: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), Global: /* @__PURE__ */ type({  }).partial().onUndeclaredKey("reject"), ReplicatedJob: /* @__PURE__ */ type({ MaxConcurrent: "number.integer = 1", TotalCompletions: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), GlobalJob: /* @__PURE__ */ type({  }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject"), UpdateConfig: /* @__PURE__ */ type({ Parallelism: /* @__PURE__ */ type("number.integer"), Delay: /* @__PURE__ */ type("number.integer"), FailureAction: /* @__PURE__ */ type.enumerated("continue", "pause", "rollback"), Monitor: /* @__PURE__ */ type("number.integer"), MaxFailureRatio: /* @__PURE__ */ type("number"), Order: /* @__PURE__ */ type.enumerated("stop-first", "start-first") }).partial().onUndeclaredKey("reject"), RollbackConfig: /* @__PURE__ */ type({ Parallelism: /* @__PURE__ */ type("number.integer"), Delay: /* @__PURE__ */ type("number.integer"), FailureAction: /* @__PURE__ */ type.enumerated("continue", "pause"), Monitor: /* @__PURE__ */ type("number.integer"), MaxFailureRatio: /* @__PURE__ */ type("number"), Order: /* @__PURE__ */ type.enumerated("stop-first", "start-first") }).partial().onUndeclaredKey("reject"), Networks: /* @__PURE__ */ NetworkAttachmentConfig.array(), EndpointSpec: EndpointSpec }).partial().onUndeclaredKey("reject");
export type ServiceSpec = typeof ServiceSpec.infer;

export const Service = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Version: ObjectVersion, CreatedAt: /* @__PURE__ */ type("string"), UpdatedAt: /* @__PURE__ */ type("string"), Spec: ServiceSpec, Endpoint: /* @__PURE__ */ type({ Spec: EndpointSpec, Ports: /* @__PURE__ */ EndpointPortConfig.array(), VirtualIPs: /* @__PURE__ */ type({ NetworkID: /* @__PURE__ */ type("string"), Addr: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").array() }).partial().onUndeclaredKey("reject"), UpdateStatus: /* @__PURE__ */ type({ State: /* @__PURE__ */ type.enumerated("updating", "paused", "completed"), StartedAt: /* @__PURE__ */ type("string"), CompletedAt: /* @__PURE__ */ type("string"), Message: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject"), ServiceStatus: /* @__PURE__ */ type({ RunningTasks: /* @__PURE__ */ type("number.integer"), DesiredTasks: /* @__PURE__ */ type("number.integer"), CompletedTasks: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), JobStatus: /* @__PURE__ */ type({ JobIteration: ObjectVersion, LastExecution: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type Service = typeof Service.infer;

export const ImageDeleteResponseItem = /* @__PURE__ */ type({ Untagged: /* @__PURE__ */ type("string"), Deleted: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type ImageDeleteResponseItem = typeof ImageDeleteResponseItem.infer;

export const ServiceUpdateResponse = /* @__PURE__ */ type({ Warnings: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject");
export type ServiceUpdateResponse = typeof ServiceUpdateResponse.infer;

export const ContainerSummary = /* @__PURE__ */ type({ Id: /* @__PURE__ */ type("string"), Names: /* @__PURE__ */ type("string").array(), Image: /* @__PURE__ */ type("string"), ImageID: /* @__PURE__ */ type("string"), Command: /* @__PURE__ */ type("string"), Created: /* @__PURE__ */ type("number.integer"), Ports: /* @__PURE__ */ Port.array(), SizeRw: /* @__PURE__ */ type("number.integer"), SizeRootFs: /* @__PURE__ */ type("number.integer"), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), State: /* @__PURE__ */ type("string"), Status: /* @__PURE__ */ type("string"), HostConfig: /* @__PURE__ */ type({ NetworkMode: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject"), NetworkSettings: /* @__PURE__ */ type({ Networks: /* @__PURE__ */ type({ "[string]": EndpointSettings }) }).partial().onUndeclaredKey("reject"), Mounts: /* @__PURE__ */ MountPoint.array() }).partial().onUndeclaredKey("reject");
export type ContainerSummary = typeof ContainerSummary.infer;

export const Driver = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), "Options?": /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).onUndeclaredKey("reject");
export type Driver = typeof Driver.infer;

export const SecretSpec = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Data: /* @__PURE__ */ type("string"), Driver: Driver, Templating: Driver }).partial().onUndeclaredKey("reject");
export type SecretSpec = typeof SecretSpec.infer;

export const Secret = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Version: ObjectVersion, CreatedAt: /* @__PURE__ */ type("string"), UpdatedAt: /* @__PURE__ */ type("string"), Spec: SecretSpec }).partial().onUndeclaredKey("reject");
export type Secret = typeof Secret.infer;

export const ConfigSpec = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Labels: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), Data: /* @__PURE__ */ type("string"), Templating: Driver }).partial().onUndeclaredKey("reject");
export type ConfigSpec = typeof ConfigSpec.infer;

export const Config = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Version: ObjectVersion, CreatedAt: /* @__PURE__ */ type("string"), UpdatedAt: /* @__PURE__ */ type("string"), Spec: ConfigSpec }).partial().onUndeclaredKey("reject");
export type Config = typeof Config.infer;

export const ContainerState = /* @__PURE__ */ type({ Status: /* @__PURE__ */ type.enumerated("created", "running", "paused", "restarting", "removing", "exited", "dead"), Running: /* @__PURE__ */ type("boolean"), Paused: /* @__PURE__ */ type("boolean"), Restarting: /* @__PURE__ */ type("boolean"), OOMKilled: /* @__PURE__ */ type("boolean"), Dead: /* @__PURE__ */ type("boolean"), Pid: /* @__PURE__ */ type("number.integer"), ExitCode: /* @__PURE__ */ type("number.integer"), Error: /* @__PURE__ */ type("string"), StartedAt: /* @__PURE__ */ type("string"), FinishedAt: /* @__PURE__ */ type("string"), Health: Health }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null"));
export type ContainerState = typeof ContainerState.infer;

export const ContainerCreateResponse = /* @__PURE__ */ type({ Id: /* @__PURE__ */ type("string"), Warnings: /* @__PURE__ */ type("string").array() }).onUndeclaredKey("reject");
export type ContainerCreateResponse = typeof ContainerCreateResponse.infer;

export const ContainerWaitExitError = /* @__PURE__ */ type({ Message: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type ContainerWaitExitError = typeof ContainerWaitExitError.infer;

export const ContainerWaitResponse = /* @__PURE__ */ type({ StatusCode: /* @__PURE__ */ type("number.integer"), "Error?": ContainerWaitExitError }).onUndeclaredKey("reject");
export type ContainerWaitResponse = typeof ContainerWaitResponse.infer;

export const SystemVersion = /* @__PURE__ */ type({ Platform: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), Components: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Version: /* @__PURE__ */ type("string"), "Details?": /* @__PURE__ */ type({  }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null")) }).onUndeclaredKey("reject").array(), Version: /* @__PURE__ */ type("string"), ApiVersion: /* @__PURE__ */ type("string"), MinAPIVersion: /* @__PURE__ */ type("string"), GitCommit: /* @__PURE__ */ type("string"), GoVersion: /* @__PURE__ */ type("string"), Os: /* @__PURE__ */ type("string"), Arch: /* @__PURE__ */ type("string"), KernelVersion: /* @__PURE__ */ type("string"), Experimental: /* @__PURE__ */ type("boolean"), BuildTime: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type SystemVersion = typeof SystemVersion.infer;

export const PluginsInfo = /* @__PURE__ */ type({ Volume: /* @__PURE__ */ type("string").array(), Network: /* @__PURE__ */ type("string").array(), Authorization: /* @__PURE__ */ type("string").array(), Log: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject");
export type PluginsInfo = typeof PluginsInfo.infer;

export const IndexInfo = /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), Mirrors: /* @__PURE__ */ type("string").array(), Secure: /* @__PURE__ */ type("boolean"), Official: /* @__PURE__ */ type("boolean") }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null"));
export type IndexInfo = typeof IndexInfo.infer;

export const RegistryServiceConfig = /* @__PURE__ */ type({ AllowNondistributableArtifactsCIDRs: /* @__PURE__ */ type("string").array(), AllowNondistributableArtifactsHostnames: /* @__PURE__ */ type("string").array(), InsecureRegistryCIDRs: /* @__PURE__ */ type("string").array(), IndexConfigs: /* @__PURE__ */ type({ "[string]": IndexInfo }), Mirrors: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject").or(/* @__PURE__ */ type("null"));
export type RegistryServiceConfig = typeof RegistryServiceConfig.infer;

export const Runtime = /* @__PURE__ */ type({ path: /* @__PURE__ */ type("string"), runtimeArgs: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")) }).partial().onUndeclaredKey("reject");
export type Runtime = typeof Runtime.infer;

export const LocalNodeState = /* @__PURE__ */ type.enumerated("", "inactive", "pending", "active", "error", "locked");
export type LocalNodeState = typeof LocalNodeState.infer;

export const PeerNode = /* @__PURE__ */ type({ NodeID: /* @__PURE__ */ type("string"), Addr: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type PeerNode = typeof PeerNode.infer;

export const SwarmInfo = /* @__PURE__ */ type({ NodeID: "string = \"\"", NodeAddr: "string = \"\"", LocalNodeState: LocalNodeState, ControlAvailable: "boolean = false", Error: "string = \"\"", RemoteManagers: /* @__PURE__ */ PeerNode.array().or(/* @__PURE__ */ type("null")), Nodes: /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), Managers: /* @__PURE__ */ type("number.integer").or(/* @__PURE__ */ type("null")), Cluster: ClusterInfo }).partial().onUndeclaredKey("reject");
export type SwarmInfo = typeof SwarmInfo.infer;

export const Commit = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Expected: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type Commit = typeof Commit.infer;

export const SystemInfo = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Containers: /* @__PURE__ */ type("number.integer"), ContainersRunning: /* @__PURE__ */ type("number.integer"), ContainersPaused: /* @__PURE__ */ type("number.integer"), ContainersStopped: /* @__PURE__ */ type("number.integer"), Images: /* @__PURE__ */ type("number.integer"), Driver: /* @__PURE__ */ type("string"), DriverStatus: /* @__PURE__ */ type("string").array().array(), DockerRootDir: /* @__PURE__ */ type("string"), Plugins: PluginsInfo, MemoryLimit: /* @__PURE__ */ type("boolean"), SwapLimit: /* @__PURE__ */ type("boolean"), KernelMemoryTCP: /* @__PURE__ */ type("boolean"), CpuCfsPeriod: /* @__PURE__ */ type("boolean"), CpuCfsQuota: /* @__PURE__ */ type("boolean"), CPUShares: /* @__PURE__ */ type("boolean"), CPUSet: /* @__PURE__ */ type("boolean"), PidsLimit: /* @__PURE__ */ type("boolean"), OomKillDisable: /* @__PURE__ */ type("boolean"), IPv4Forwarding: /* @__PURE__ */ type("boolean"), BridgeNfIptables: /* @__PURE__ */ type("boolean"), BridgeNfIp6tables: /* @__PURE__ */ type("boolean"), Debug: /* @__PURE__ */ type("boolean"), NFd: /* @__PURE__ */ type("number.integer"), NGoroutines: /* @__PURE__ */ type("number.integer"), SystemTime: /* @__PURE__ */ type("string"), LoggingDriver: /* @__PURE__ */ type("string"), CgroupDriver: /* @__PURE__ */ type.enumerated("cgroupfs", "systemd", "none"), CgroupVersion: /* @__PURE__ */ type.enumerated("1", "2"), NEventsListener: /* @__PURE__ */ type("number.integer"), KernelVersion: /* @__PURE__ */ type("string"), OperatingSystem: /* @__PURE__ */ type("string"), OSVersion: /* @__PURE__ */ type("string"), OSType: /* @__PURE__ */ type("string"), Architecture: /* @__PURE__ */ type("string"), NCPU: /* @__PURE__ */ type("number.integer"), MemTotal: /* @__PURE__ */ type("number.integer"), IndexServerAddress: "string = \"https://index.docker.io/v1/\"", RegistryConfig: RegistryServiceConfig, GenericResources: GenericResources, HttpProxy: /* @__PURE__ */ type("string"), HttpsProxy: /* @__PURE__ */ type("string"), NoProxy: /* @__PURE__ */ type("string"), Name: /* @__PURE__ */ type("string"), Labels: /* @__PURE__ */ type("string").array(), ExperimentalBuild: /* @__PURE__ */ type("boolean"), ServerVersion: /* @__PURE__ */ type("string"), Runtimes: /* @__PURE__ */ type({ "[string]": Runtime }), DefaultRuntime: "string = \"runc\"", Swarm: SwarmInfo, LiveRestoreEnabled: "boolean = false", Isolation: /* @__PURE__ */ type.enumerated("default", "hyperv", "process"), InitBinary: /* @__PURE__ */ type("string"), ContainerdCommit: Commit, RuncCommit: Commit, InitCommit: Commit, SecurityOptions: /* @__PURE__ */ type("string").array(), ProductLicense: /* @__PURE__ */ type("string"), DefaultAddressPools: /* @__PURE__ */ type({ Base: /* @__PURE__ */ type("string"), Size: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject").array(), Warnings: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject");
export type SystemInfo = typeof SystemInfo.infer;

export const EventActor = /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Attributes: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).partial().onUndeclaredKey("reject");
export type EventActor = typeof EventActor.infer;

export const EventMessage = /* @__PURE__ */ type({ Type: /* @__PURE__ */ type.enumerated("builder", "config", "container", "daemon", "image", "network", "node", "plugin", "secret", "service", "volume"), Action: /* @__PURE__ */ type("string"), Actor: EventActor, scope: /* @__PURE__ */ type.enumerated("local", "swarm"), time: /* @__PURE__ */ type("number.integer"), timeNano: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject");
export type EventMessage = typeof EventMessage.infer;

export const OCIDescriptor = /* @__PURE__ */ type({ mediaType: /* @__PURE__ */ type("string"), digest: /* @__PURE__ */ type("string"), size: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject");
export type OCIDescriptor = typeof OCIDescriptor.infer;

export const OCIPlatform = /* @__PURE__ */ type({ architecture: /* @__PURE__ */ type("string"), os: /* @__PURE__ */ type("string"), "os.version": /* @__PURE__ */ type("string"), "os.features": /* @__PURE__ */ type("string").array(), variant: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject");
export type OCIPlatform = typeof OCIPlatform.infer;

export const DistributionInspect = /* @__PURE__ */ type({ Descriptor: OCIDescriptor, Platforms: /* @__PURE__ */ OCIPlatform.array() }).onUndeclaredKey("reject");
export type DistributionInspect = typeof DistributionInspect.infer;
// </Schemas>

// <Endpoints>
export type get_ContainerList = typeof get_ContainerList;
export const get_ContainerList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ all: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), limit: /* @__PURE__ */ type("string.integer.parse"), size: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ ContainerSummary.array(), 400: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerCreate = typeof post_ContainerCreate;
export const post_ContainerCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string").narrow((s) => typeof s === "string" && new RegExp("^/?[a-zA-Z0-9][a-zA-Z0-9_.-]+$").test(s)), platform: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ ContainerConfig.onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ HostConfig: HostConfig, NetworkingConfig: NetworkingConfig }).partial().onUndeclaredKey("reject").onUndeclaredKey("ignore")).onUndeclaredKey("reject") },
  responses: { 201: ContainerCreateResponse, 400: ErrorResponse, 404: ErrorResponse, 409: ErrorResponse, 500: ErrorResponse },
};

export type get_ContainerInspect = typeof get_ContainerInspect;
export const get_ContainerInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ size: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ Id: /* @__PURE__ */ type("string"), Created: /* @__PURE__ */ type("string"), Path: /* @__PURE__ */ type("string"), Args: /* @__PURE__ */ type("string").array(), State: ContainerState, Image: /* @__PURE__ */ type("string"), ResolvConfPath: /* @__PURE__ */ type("string"), HostnamePath: /* @__PURE__ */ type("string"), HostsPath: /* @__PURE__ */ type("string"), LogPath: /* @__PURE__ */ type("string"), Name: /* @__PURE__ */ type("string"), RestartCount: /* @__PURE__ */ type("number.integer"), Driver: /* @__PURE__ */ type("string"), Platform: /* @__PURE__ */ type("string"), MountLabel: /* @__PURE__ */ type("string"), ProcessLabel: /* @__PURE__ */ type("string"), AppArmorProfile: /* @__PURE__ */ type("string"), ExecIDs: /* @__PURE__ */ type("string").array().or(/* @__PURE__ */ type("null")), HostConfig: HostConfig, GraphDriver: GraphDriverData, SizeRw: /* @__PURE__ */ type("number.integer"), SizeRootFs: /* @__PURE__ */ type("number.integer"), Mounts: /* @__PURE__ */ MountPoint.array(), Config: ContainerConfig, NetworkSettings: NetworkSettings }).partial().onUndeclaredKey("reject"), 404: ErrorResponse, 500: ErrorResponse },
};

export type get_ContainerTop = typeof get_ContainerTop;
export const get_ContainerTop = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/top'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ ps_args: "string = \"-ef\"" }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ Titles: /* @__PURE__ */ type("string").array(), Processes: /* @__PURE__ */ type("string").array().array() }).partial().onUndeclaredKey("reject"), 404: ErrorResponse, 500: ErrorResponse },
};

export type get_ContainerLogs = typeof get_ContainerLogs;
export const get_ContainerLogs = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/logs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ follow: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdout: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stderr: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), since: /* @__PURE__ */ type("string.integer.parse"), until: /* @__PURE__ */ type("string.integer.parse"), timestamps: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), tail: "string = \"all\"" }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

export type get_ContainerChanges = typeof get_ContainerChanges;
export const get_ContainerChanges = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/changes'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ FilesystemChange.array(), 404: ErrorResponse, 500: ErrorResponse },
};

export type get_ContainerExport = typeof get_ContainerExport;
export const get_ContainerExport = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/export'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse.or(/* @__PURE__ */ type("unknown")), 500: ErrorResponse },
};

export type get_ContainerStats = typeof get_ContainerStats;
export const get_ContainerStats = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/stats'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ stream: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), "one-shot": /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") }), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerResize = typeof post_ContainerResize;
export const post_ContainerResize = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/resize'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ h: /* @__PURE__ */ type("string.integer.parse"), w: /* @__PURE__ */ type("string.integer.parse") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse.or(/* @__PURE__ */ type("unknown")), 500: ErrorResponse },
};

export type post_ContainerStart = typeof post_ContainerStart;
export const post_ContainerStart = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/start'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ detachKeys: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 304: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerStop = typeof post_ContainerStop;
export const post_ContainerStop = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/stop'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ signal: /* @__PURE__ */ type("string"), t: /* @__PURE__ */ type("string.integer.parse") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 304: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerRestart = typeof post_ContainerRestart;
export const post_ContainerRestart = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/restart'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ signal: /* @__PURE__ */ type("string"), t: /* @__PURE__ */ type("string.integer.parse") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerKill = typeof post_ContainerKill;
export const post_ContainerKill = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/kill'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ signal: "string = \"SIGKILL\"" }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 409: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerUpdate = typeof post_ContainerUpdate;
export const post_ContainerUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ Resources.onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ RestartPolicy: RestartPolicy }).partial().onUndeclaredKey("reject").onUndeclaredKey("ignore")).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ Warnings: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerRename = typeof post_ContainerRename;
export const post_ContainerRename = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/rename'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 409: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerPause = typeof post_ContainerPause;
export const post_ContainerPause = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/pause'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerUnpause = typeof post_ContainerUnpause;
export const post_ContainerUnpause = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/unpause'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerAttach = typeof post_ContainerAttach;
export const post_ContainerAttach = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/attach'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ detachKeys: /* @__PURE__ */ type("string"), logs: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stream: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdin: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdout: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stderr: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 101: /* @__PURE__ */ type("unknown"), 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

export type get_ContainerAttachWebsocket = typeof get_ContainerAttachWebsocket;
export const get_ContainerAttachWebsocket = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/attach/ws'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ detachKeys: /* @__PURE__ */ type("string"), logs: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stream: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdin: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdout: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stderr: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 101: /* @__PURE__ */ type("unknown"), 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse },
};

export type post_ContainerWait = typeof post_ContainerWait;
export const post_ContainerWait = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/wait'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ condition: /* @__PURE__ */ type.enumerated("not-running", "next-exit", "removed") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: ContainerWaitResponse, 400: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse },
};

export type delete_ContainerDelete = typeof delete_ContainerDelete;
export const delete_ContainerDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/containers/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ v: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), force: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), link: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 404: ErrorResponse, 409: ErrorResponse, 500: ErrorResponse },
};

export type get_ContainerArchive = typeof get_ContainerArchive;
export const get_ContainerArchive = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/archive'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ path: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

export type put_PutContainerArchive = typeof put_PutContainerArchive;
export const put_PutContainerArchive = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/containers/{id}/archive'"),
  requestFormat: /* @__PURE__ */ type("'binary'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ path: /* @__PURE__ */ type("string"), "noOverwriteDirNonDir?": /* @__PURE__ */ type("string"), "copyUIDGID?": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type.instanceOf(Blob) },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 403: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse },
};

export type head_ContainerArchiveInfo = typeof head_ContainerArchiveInfo;
export const head_ContainerArchiveInfo = {
  method: /* @__PURE__ */ type("'HEAD'"),
  path: /* @__PURE__ */ type("'/containers/{id}/archive'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ path: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse },
  responseHeaders: { 200: /* @__PURE__ */ type({ "X-Docker-Container-Path-Stat": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
};

export type post_ContainerPrune = typeof post_ContainerPrune;
export const post_ContainerPrune = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/prune'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ ContainersDeleted: /* @__PURE__ */ type("string").array(), SpaceReclaimed: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), 500: ErrorResponse },
};

export type get_ImageList = typeof get_ImageList;
export const get_ImageList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ all: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), filters: /* @__PURE__ */ type("string"), "shared-size": /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), digests: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ ImageSummary.array(), 500: ErrorResponse },
};

export type post_ImageBuild = typeof post_ImageBuild;
export const post_ImageBuild = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/build'"),
  requestFormat: /* @__PURE__ */ type("'binary'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ dockerfile: "string = \"Dockerfile\"", t: /* @__PURE__ */ type("string"), extrahosts: /* @__PURE__ */ type("string"), remote: /* @__PURE__ */ type("string"), q: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), nocache: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), cachefrom: /* @__PURE__ */ type("string"), pull: /* @__PURE__ */ type("string"), rm: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), forcerm: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), memory: /* @__PURE__ */ type("string.integer.parse"), memswap: /* @__PURE__ */ type("string.integer.parse"), cpushares: /* @__PURE__ */ type("string.integer.parse"), cpusetcpus: /* @__PURE__ */ type("string"), cpuperiod: /* @__PURE__ */ type("string.integer.parse"), cpuquota: /* @__PURE__ */ type("string.integer.parse"), buildargs: /* @__PURE__ */ type("string"), shmsize: /* @__PURE__ */ type("string.integer.parse"), squash: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), labels: /* @__PURE__ */ type("string"), networkmode: /* @__PURE__ */ type("string"), platform: /* @__PURE__ */ type("string"), target: /* @__PURE__ */ type("string"), outputs: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "Content-type": "'application/x-tar' = \"application/x-tar\"", "X-Registry-Config": /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ type.instanceOf(Blob) },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 500: ErrorResponse },
};

export type post_BuildPrune = typeof post_BuildPrune;
export const post_BuildPrune = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/build/prune'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ "keep-storage": /* @__PURE__ */ type("string.integer.parse"), all: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ CachesDeleted: /* @__PURE__ */ type("string").array(), SpaceReclaimed: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), 500: ErrorResponse },
};

export type post_ImageCreate = typeof post_ImageCreate;
export const post_ImageCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/images/create'"),
  requestFormat: /* @__PURE__ */ type("'text'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ fromImage: /* @__PURE__ */ type("string"), fromSrc: /* @__PURE__ */ type("string"), repo: /* @__PURE__ */ type("string"), tag: /* @__PURE__ */ type("string"), message: /* @__PURE__ */ type("string"), changes: /* @__PURE__ */ type("string").array(), platform: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Registry-Auth": /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ type("string") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type get_ImageInspect = typeof get_ImageInspect;
export const get_ImageInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/{name}/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: ImageInspect, 404: ErrorResponse, 500: ErrorResponse },
};

export type get_ImageHistory = typeof get_ImageHistory;
export const get_ImageHistory = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/{name}/history'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ Id: /* @__PURE__ */ type("string"), Created: /* @__PURE__ */ type("number.integer"), CreatedBy: /* @__PURE__ */ type("string"), Tags: /* @__PURE__ */ type("string").array(), Size: /* @__PURE__ */ type("number.integer"), Comment: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject").array(), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_ImagePush = typeof post_ImagePush;
export const post_ImagePush = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/images/{name}/push'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ tag: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Registry-Auth": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_ImageTag = typeof post_ImageTag;
export const post_ImageTag = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/images/{name}/tag'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ repo: /* @__PURE__ */ type("string"), tag: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 201: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 404: ErrorResponse, 409: ErrorResponse, 500: ErrorResponse },
};

export type delete_ImageDelete = typeof delete_ImageDelete;
export const delete_ImageDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/images/{name}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), noprune: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ ImageDeleteResponseItem.array(), 404: ErrorResponse, 409: ErrorResponse, 500: ErrorResponse },
};

export type get_ImageSearch = typeof get_ImageSearch;
export const get_ImageSearch = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/search'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ term: /* @__PURE__ */ type("string"), "limit?": /* @__PURE__ */ type("string.integer.parse"), "filters?": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ description: /* @__PURE__ */ type("string"), is_official: /* @__PURE__ */ type("boolean"), is_automated: /* @__PURE__ */ type("boolean"), name: /* @__PURE__ */ type("string"), star_count: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject").array(), 500: ErrorResponse },
};

export type post_ImagePrune = typeof post_ImagePrune;
export const post_ImagePrune = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/images/prune'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ ImagesDeleted: /* @__PURE__ */ ImageDeleteResponseItem.array(), SpaceReclaimed: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), 500: ErrorResponse },
};

export type post_SystemAuth = typeof post_SystemAuth;
export const post_SystemAuth = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/auth'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: AuthConfig },
  responses: { 200: /* @__PURE__ */ type({ Status: /* @__PURE__ */ type("string"), "IdentityToken?": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), 204: /* @__PURE__ */ type("unknown"), 401: ErrorResponse, 500: ErrorResponse },
};

export type get_SystemInfo = typeof get_SystemInfo;
export const get_SystemInfo = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/info'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: SystemInfo, 500: ErrorResponse },
};

export type get_SystemVersion = typeof get_SystemVersion;
export const get_SystemVersion = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/version'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: SystemVersion, 500: ErrorResponse },
};

export type get_SystemPing = typeof get_SystemPing;
export const get_SystemPing = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/_ping'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: /* @__PURE__ */ type("string"), 500: ErrorResponse },
  responseHeaders: { 200: /* @__PURE__ */ type({ Swarm: /* @__PURE__ */ type.enumerated("inactive", "pending", "error", "locked", "active/worker", "active/manager"), "Docker-Experimental": /* @__PURE__ */ type("boolean"), "Cache-Control": "string = \"no-cache, no-store, must-revalidate\"", Pragma: "string = \"no-cache\"", "API-Version": /* @__PURE__ */ type("string"), "Builder-Version": "string = \"2\"" }).onUndeclaredKey("reject"), 500: /* @__PURE__ */ type({ "Cache-Control": "string = \"no-cache, no-store, must-revalidate\"", Pragma: "string = \"no-cache\"" }).onUndeclaredKey("reject") },
};

export type head_SystemPingHead = typeof head_SystemPingHead;
export const head_SystemPingHead = {
  method: /* @__PURE__ */ type("'HEAD'"),
  path: /* @__PURE__ */ type("'/_ping'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: /* @__PURE__ */ type("string"), 500: ErrorResponse },
  responseHeaders: { 200: /* @__PURE__ */ type({ Swarm: /* @__PURE__ */ type.enumerated("inactive", "pending", "error", "locked", "active/worker", "active/manager"), "Docker-Experimental": /* @__PURE__ */ type("boolean"), "Cache-Control": "string = \"no-cache, no-store, must-revalidate\"", Pragma: "string = \"no-cache\"", "API-Version": /* @__PURE__ */ type("string"), "Builder-Version": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
};

export type post_ImageCommit = typeof post_ImageCommit;
export const post_ImageCommit = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/commit'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ container: /* @__PURE__ */ type("string"), repo: /* @__PURE__ */ type("string"), tag: /* @__PURE__ */ type("string"), comment: /* @__PURE__ */ type("string"), author: /* @__PURE__ */ type("string"), pause: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), changes: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), body: ContainerConfig },
  responses: { 201: IdResponse, 404: ErrorResponse, 500: ErrorResponse },
};

export type get_SystemEvents = typeof get_SystemEvents;
export const get_SystemEvents = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/events'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ since: /* @__PURE__ */ type("string"), until: /* @__PURE__ */ type("string"), filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: EventMessage, 400: ErrorResponse, 500: ErrorResponse },
};

export type get_SystemDataUsage = typeof get_SystemDataUsage;
export const get_SystemDataUsage = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/system/df'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ type: /* @__PURE__ */ type.enumerated("container", "image", "volume", "build-cache").array() }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ LayersSize: /* @__PURE__ */ type("number.integer"), Images: /* @__PURE__ */ ImageSummary.array(), Containers: /* @__PURE__ */ ContainerSummary.array(), Volumes: /* @__PURE__ */ Volume.array(), BuildCache: /* @__PURE__ */ BuildCache.array() }).partial().onUndeclaredKey("reject"), 500: ErrorResponse },
};

export type get_ImageGet = typeof get_ImageGet;
export const get_ImageGet = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/{name}/get'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

export type get_ImageGetAll = typeof get_ImageGetAll;
export const get_ImageGetAll = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/get'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ names: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

export type post_ImageLoad = typeof post_ImageLoad;
export const post_ImageLoad = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/images/load'"),
  requestFormat: /* @__PURE__ */ type("'text'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ quiet: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 500: ErrorResponse },
};

export type post_ContainerExec = typeof post_ContainerExec;
export const post_ContainerExec = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/exec'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type({ AttachStdin: /* @__PURE__ */ type("boolean"), AttachStdout: /* @__PURE__ */ type("boolean"), AttachStderr: /* @__PURE__ */ type("boolean"), ConsoleSize: /* @__PURE__ */ type("number.integer >= 0").array().atLeastLength(2).atMostLength(2).or(/* @__PURE__ */ type("null")), DetachKeys: /* @__PURE__ */ type("string"), Tty: /* @__PURE__ */ type("boolean"), Env: /* @__PURE__ */ type("string").array(), Cmd: /* @__PURE__ */ type("string").array(), Privileged: "boolean = false", User: /* @__PURE__ */ type("string"), WorkingDir: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 201: IdResponse, 404: ErrorResponse, 409: ErrorResponse, 500: ErrorResponse },
};

export type post_ExecStart = typeof post_ExecStart;
export const post_ExecStart = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/exec/{id}/start'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type({ Detach: /* @__PURE__ */ type("boolean"), Tty: /* @__PURE__ */ type("boolean"), ConsoleSize: /* @__PURE__ */ type("number.integer >= 0").array().atLeastLength(2).atMostLength(2).or(/* @__PURE__ */ type("null")) }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 409: /* @__PURE__ */ type("unknown") },
};

export type post_ExecResize = typeof post_ExecResize;
export const post_ExecResize = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/exec/{id}/resize'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ h: /* @__PURE__ */ type("string.integer.parse"), w: /* @__PURE__ */ type("string.integer.parse") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse },
};

export type get_ExecInspect = typeof get_ExecInspect;
export const get_ExecInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/exec/{id}/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ CanRemove: /* @__PURE__ */ type("boolean"), DetachKeys: /* @__PURE__ */ type("string"), ID: /* @__PURE__ */ type("string"), Running: /* @__PURE__ */ type("boolean"), ExitCode: /* @__PURE__ */ type("number.integer"), ProcessConfig: ProcessConfig, OpenStdin: /* @__PURE__ */ type("boolean"), OpenStderr: /* @__PURE__ */ type("boolean"), OpenStdout: /* @__PURE__ */ type("boolean"), ContainerID: /* @__PURE__ */ type("string"), Pid: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), 404: ErrorResponse, 500: ErrorResponse },
};

export type get_VolumeList = typeof get_VolumeList;
export const get_VolumeList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/volumes'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: VolumeListResponse, 500: ErrorResponse },
};

export type post_VolumeCreate = typeof post_VolumeCreate;
export const post_VolumeCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/volumes/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: VolumeCreateOptions },
  responses: { 201: Volume, 500: ErrorResponse },
};

export type get_VolumeInspect = typeof get_VolumeInspect;
export const get_VolumeInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/volumes/{name}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: Volume, 404: ErrorResponse, 500: ErrorResponse },
};

export type put_VolumeUpdate = typeof put_VolumeUpdate;
export const put_VolumeUpdate = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/volumes/{name}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: /* @__PURE__ */ type("string.integer.parse") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type({ Spec: ClusterVolumeSpec }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type delete_VolumeDelete = typeof delete_VolumeDelete;
export const delete_VolumeDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/volumes/{name}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 409: ErrorResponse, 500: ErrorResponse },
};

export type post_VolumePrune = typeof post_VolumePrune;
export const post_VolumePrune = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/volumes/prune'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ VolumesDeleted: /* @__PURE__ */ type("string").array(), SpaceReclaimed: /* @__PURE__ */ type("number.integer") }).partial().onUndeclaredKey("reject"), 500: ErrorResponse },
};

export type get_NetworkList = typeof get_NetworkList;
export const get_NetworkList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/networks'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Network.array(), 500: ErrorResponse },
};

export type get_NetworkInspect = typeof get_NetworkInspect;
export const get_NetworkInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/networks/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ verbose: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), scope: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: Network, 404: ErrorResponse, 500: ErrorResponse },
};

export type delete_NetworkDelete = typeof delete_NetworkDelete;
export const delete_NetworkDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/networks/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 403: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse },
};

export type post_NetworkCreate = typeof post_NetworkCreate;
export const post_NetworkCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/networks/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ type({ Name: /* @__PURE__ */ type("string"), "CheckDuplicate?": /* @__PURE__ */ type("boolean"), Driver: "string = \"bridge\"", "Internal?": /* @__PURE__ */ type("boolean"), "Attachable?": /* @__PURE__ */ type("boolean"), "Ingress?": /* @__PURE__ */ type("boolean"), "IPAM?": IPAM, "EnableIPv6?": /* @__PURE__ */ type("boolean"), "Options?": /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }), "Labels?": /* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("string") }) }).onUndeclaredKey("reject") },
  responses: { 201: /* @__PURE__ */ type({ Id: /* @__PURE__ */ type("string"), Warning: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject"), 403: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse },
};

export type post_NetworkConnect = typeof post_NetworkConnect;
export const post_NetworkConnect = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/networks/{id}/connect'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type({ Container: /* @__PURE__ */ type("string"), EndpointConfig: EndpointSettings }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 403: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse },
};

export type post_NetworkDisconnect = typeof post_NetworkDisconnect;
export const post_NetworkDisconnect = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/networks/{id}/disconnect'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type({ Container: /* @__PURE__ */ type("string"), Force: /* @__PURE__ */ type("boolean") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 403: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse },
};

export type post_NetworkPrune = typeof post_NetworkPrune;
export const post_NetworkPrune = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/networks/prune'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ NetworksDeleted: /* @__PURE__ */ type("string").array() }).partial().onUndeclaredKey("reject"), 500: ErrorResponse },
};

export type get_PluginList = typeof get_PluginList;
export const get_PluginList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/plugins'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Plugin.array(), 500: ErrorResponse },
};

export type get_GetPluginPrivileges = typeof get_GetPluginPrivileges;
export const get_GetPluginPrivileges = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/plugins/privileges'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ remote: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ PluginPrivilege.array(), 500: ErrorResponse },
};

export type post_PluginPull = typeof post_PluginPull;
export const post_PluginPull = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/pull'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ remote: /* @__PURE__ */ type("string"), "name?": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Registry-Auth": /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ PluginPrivilege.array() },
  responses: { 204: /* @__PURE__ */ type("unknown"), 500: ErrorResponse },
};

export type get_PluginInspect = typeof get_PluginInspect;
export const get_PluginInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: Plugin, 404: ErrorResponse, 500: ErrorResponse },
};

export type delete_PluginDelete = typeof delete_PluginDelete;
export const delete_PluginDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/plugins/{name}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: Plugin, 404: ErrorResponse, 500: ErrorResponse },
};

export type post_PluginEnable = typeof post_PluginEnable;
export const post_PluginEnable = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/enable'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ timeout: /* @__PURE__ */ type("string.integer.parse") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_PluginDisable = typeof post_PluginDisable;
export const post_PluginDisable = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/disable'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_PluginUpgrade = typeof post_PluginUpgrade;
export const post_PluginUpgrade = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/upgrade'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ remote: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Registry-Auth": /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ PluginPrivilege.array() },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_PluginCreate = typeof post_PluginCreate;
export const post_PluginCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/create'"),
  requestFormat: /* @__PURE__ */ type("'text'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 500: ErrorResponse },
};

export type post_PluginPush = typeof post_PluginPush;
export const post_PluginPush = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/push'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type post_PluginSet = typeof post_PluginSet;
export const post_PluginSet = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/set'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type("string").array() },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse },
};

export type get_NodeList = typeof get_NodeList;
export const get_NodeList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/nodes'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Node.array(), 500: ErrorResponse, 503: ErrorResponse },
};

export type get_NodeInspect = typeof get_NodeInspect;
export const get_NodeInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/nodes/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: Node, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type delete_NodeDelete = typeof delete_NodeDelete;
export const delete_NodeDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/nodes/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type post_NodeUpdate = typeof post_NodeUpdate;
export const post_NodeUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/nodes/{id}/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: /* @__PURE__ */ type("string.integer.parse") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: NodeSpec },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type get_SwarmInspect = typeof get_SwarmInspect;
export const get_SwarmInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/swarm'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: Swarm, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type post_SwarmInit = typeof post_SwarmInit;
export const post_SwarmInit = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/swarm/init'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ type({ ListenAddr: /* @__PURE__ */ type("string"), AdvertiseAddr: /* @__PURE__ */ type("string"), DataPathAddr: /* @__PURE__ */ type("string"), DataPathPort: /* @__PURE__ */ type("number.integer"), DefaultAddrPool: /* @__PURE__ */ type("string").array(), ForceNewCluster: /* @__PURE__ */ type("boolean"), SubnetSize: /* @__PURE__ */ type("number.integer"), Spec: SwarmSpec }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("string"), 400: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type post_SwarmJoin = typeof post_SwarmJoin;
export const post_SwarmJoin = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/swarm/join'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ type({ ListenAddr: /* @__PURE__ */ type("string"), AdvertiseAddr: /* @__PURE__ */ type("string"), DataPathAddr: /* @__PURE__ */ type("string"), RemoteAddrs: /* @__PURE__ */ type("string").array(), JoinToken: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type post_SwarmLeave = typeof post_SwarmLeave;
export const post_SwarmLeave = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/swarm/leave'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 500: ErrorResponse, 503: ErrorResponse },
};

export type post_SwarmUpdate = typeof post_SwarmUpdate;
export const post_SwarmUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/swarm/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: /* @__PURE__ */ type("string.integer.parse"), rotateWorkerToken: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), rotateManagerToken: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), rotateManagerUnlockKey: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).onUndeclaredKey("reject"), body: SwarmSpec },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type get_SwarmUnlockkey = typeof get_SwarmUnlockkey;
export const get_SwarmUnlockkey = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/swarm/unlockkey'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: /* @__PURE__ */ type({ UnlockKey: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject"), 500: ErrorResponse, 503: ErrorResponse },
};

export type post_SwarmUnlock = typeof post_SwarmUnlock;
export const post_SwarmUnlock = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/swarm/unlock'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ type({ UnlockKey: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 500: ErrorResponse, 503: ErrorResponse },
};

export type get_ServiceList = typeof get_ServiceList;
export const get_ServiceList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/services'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string"), status: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Service.array(), 500: ErrorResponse, 503: ErrorResponse },
};

export type post_ServiceCreate = typeof post_ServiceCreate;
export const post_ServiceCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/services/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Registry-Auth": /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ ServiceSpec.onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") })) },
  responses: { 201: /* @__PURE__ */ type({ ID: /* @__PURE__ */ type("string"), Warning: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject"), 400: ErrorResponse, 403: ErrorResponse, 409: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type get_ServiceInspect = typeof get_ServiceInspect;
export const get_ServiceInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/services/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ insertDefaults: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: Service, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type delete_ServiceDelete = typeof delete_ServiceDelete;
export const delete_ServiceDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/services/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type post_ServiceUpdate = typeof post_ServiceUpdate;
export const post_ServiceUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/services/{id}/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: /* @__PURE__ */ type("string.integer.parse"), registryAuthFrom: /* @__PURE__ */ type.enumerated("spec", "previous-spec"), "rollback?": /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Registry-Auth": /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ ServiceSpec.onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") })) },
  responses: { 200: ServiceUpdateResponse, 400: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type get_ServiceLogs = typeof get_ServiceLogs;
export const get_ServiceLogs = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/services/{id}/logs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ details: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), follow: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdout: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stderr: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), since: /* @__PURE__ */ type("string.integer.parse"), timestamps: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), tail: "string = \"all\"" }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown"), 503: /* @__PURE__ */ type("unknown") },
};

export type get_TaskList = typeof get_TaskList;
export const get_TaskList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/tasks'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Task.array(), 500: ErrorResponse, 503: ErrorResponse },
};

export type get_TaskInspect = typeof get_TaskInspect;
export const get_TaskInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/tasks/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: Task, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type get_TaskLogs = typeof get_TaskLogs;
export const get_TaskLogs = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/tasks/{id}/logs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ details: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), follow: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdout: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stderr: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), since: /* @__PURE__ */ type("string.integer.parse"), timestamps: /* @__PURE__ */ type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), tail: "string = \"all\"" }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown"), 503: /* @__PURE__ */ type("unknown") },
};

export type get_SecretList = typeof get_SecretList;
export const get_SecretList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/secrets'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Secret.array(), 500: ErrorResponse, 503: ErrorResponse },
};

export type post_SecretCreate = typeof post_SecretCreate;
export const post_SecretCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/secrets/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ SecretSpec.onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") })) },
  responses: { 201: IdResponse, 409: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type get_SecretInspect = typeof get_SecretInspect;
export const get_SecretInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/secrets/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: Secret, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type delete_SecretDelete = typeof delete_SecretDelete;
export const delete_SecretDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/secrets/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type post_SecretUpdate = typeof post_SecretUpdate;
export const post_SecretUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/secrets/{id}/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: /* @__PURE__ */ type("string.integer.parse") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: SecretSpec },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type get_ConfigList = typeof get_ConfigList;
export const get_ConfigList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/configs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: /* @__PURE__ */ type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Config.array(), 500: ErrorResponse, 503: ErrorResponse },
};

export type post_ConfigCreate = typeof post_ConfigCreate;
export const post_ConfigCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/configs/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ ConfigSpec.onUndeclaredKey("ignore").and(/* @__PURE__ */ type({ "[string]": /* @__PURE__ */ type("unknown") })) },
  responses: { 201: IdResponse, 409: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type get_ConfigInspect = typeof get_ConfigInspect;
export const get_ConfigInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/configs/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: Config, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type delete_ConfigDelete = typeof delete_ConfigDelete;
export const delete_ConfigDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/configs/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type post_ConfigUpdate = typeof post_ConfigUpdate;
export const post_ConfigUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/configs/{id}/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: /* @__PURE__ */ type("string.integer.parse") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject"), body: ConfigSpec },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: ErrorResponse, 404: ErrorResponse, 500: ErrorResponse, 503: ErrorResponse },
};

export type get_DistributionInspect = typeof get_DistributionInspect;
export const get_DistributionInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/distribution/{name}/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: /* @__PURE__ */ type("string") }).onUndeclaredKey("reject") },
  responses: { 200: DistributionInspect, 401: ErrorResponse, 500: ErrorResponse },
};

export type post_Session = typeof post_Session;
export const post_Session = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/session'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 101: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

// </Endpoints>

  
     // <EndpointByMethod>
     export const EndpointByMethod = {
     get: {
           "/containers/json": get_ContainerList,
"/containers/{id}/json": get_ContainerInspect,
"/containers/{id}/top": get_ContainerTop,
"/containers/{id}/logs": get_ContainerLogs,
"/containers/{id}/changes": get_ContainerChanges,
"/containers/{id}/export": get_ContainerExport,
"/containers/{id}/stats": get_ContainerStats,
"/containers/{id}/attach/ws": get_ContainerAttachWebsocket,
"/containers/{id}/archive": get_ContainerArchive,
"/images/json": get_ImageList,
"/images/{name}/json": get_ImageInspect,
"/images/{name}/history": get_ImageHistory,
"/images/search": get_ImageSearch,
"/info": get_SystemInfo,
"/version": get_SystemVersion,
"/_ping": get_SystemPing,
"/events": get_SystemEvents,
"/system/df": get_SystemDataUsage,
"/images/{name}/get": get_ImageGet,
"/images/get": get_ImageGetAll,
"/exec/{id}/json": get_ExecInspect,
"/volumes": get_VolumeList,
"/volumes/{name}": get_VolumeInspect,
"/networks": get_NetworkList,
"/networks/{id}": get_NetworkInspect,
"/plugins": get_PluginList,
"/plugins/privileges": get_GetPluginPrivileges,
"/plugins/{name}/json": get_PluginInspect,
"/nodes": get_NodeList,
"/nodes/{id}": get_NodeInspect,
"/swarm": get_SwarmInspect,
"/swarm/unlockkey": get_SwarmUnlockkey,
"/services": get_ServiceList,
"/services/{id}": get_ServiceInspect,
"/services/{id}/logs": get_ServiceLogs,
"/tasks": get_TaskList,
"/tasks/{id}": get_TaskInspect,
"/tasks/{id}/logs": get_TaskLogs,
"/secrets": get_SecretList,
"/secrets/{id}": get_SecretInspect,
"/configs": get_ConfigList,
"/configs/{id}": get_ConfigInspect,
"/distribution/{name}/json": get_DistributionInspect
         },
post: {
           "/containers/create": post_ContainerCreate,
"/containers/{id}/resize": post_ContainerResize,
"/containers/{id}/start": post_ContainerStart,
"/containers/{id}/stop": post_ContainerStop,
"/containers/{id}/restart": post_ContainerRestart,
"/containers/{id}/kill": post_ContainerKill,
"/containers/{id}/update": post_ContainerUpdate,
"/containers/{id}/rename": post_ContainerRename,
"/containers/{id}/pause": post_ContainerPause,
"/containers/{id}/unpause": post_ContainerUnpause,
"/containers/{id}/attach": post_ContainerAttach,
"/containers/{id}/wait": post_ContainerWait,
"/containers/prune": post_ContainerPrune,
"/build": post_ImageBuild,
"/build/prune": post_BuildPrune,
"/images/create": post_ImageCreate,
"/images/{name}/push": post_ImagePush,
"/images/{name}/tag": post_ImageTag,
"/images/prune": post_ImagePrune,
"/auth": post_SystemAuth,
"/commit": post_ImageCommit,
"/images/load": post_ImageLoad,
"/containers/{id}/exec": post_ContainerExec,
"/exec/{id}/start": post_ExecStart,
"/exec/{id}/resize": post_ExecResize,
"/volumes/create": post_VolumeCreate,
"/volumes/prune": post_VolumePrune,
"/networks/create": post_NetworkCreate,
"/networks/{id}/connect": post_NetworkConnect,
"/networks/{id}/disconnect": post_NetworkDisconnect,
"/networks/prune": post_NetworkPrune,
"/plugins/pull": post_PluginPull,
"/plugins/{name}/enable": post_PluginEnable,
"/plugins/{name}/disable": post_PluginDisable,
"/plugins/{name}/upgrade": post_PluginUpgrade,
"/plugins/create": post_PluginCreate,
"/plugins/{name}/push": post_PluginPush,
"/plugins/{name}/set": post_PluginSet,
"/nodes/{id}/update": post_NodeUpdate,
"/swarm/init": post_SwarmInit,
"/swarm/join": post_SwarmJoin,
"/swarm/leave": post_SwarmLeave,
"/swarm/update": post_SwarmUpdate,
"/swarm/unlock": post_SwarmUnlock,
"/services/create": post_ServiceCreate,
"/services/{id}/update": post_ServiceUpdate,
"/secrets/create": post_SecretCreate,
"/secrets/{id}/update": post_SecretUpdate,
"/configs/create": post_ConfigCreate,
"/configs/{id}/update": post_ConfigUpdate,
"/session": post_Session
         },
delete: {
           "/containers/{id}": delete_ContainerDelete,
"/images/{name}": delete_ImageDelete,
"/volumes/{name}": delete_VolumeDelete,
"/networks/{id}": delete_NetworkDelete,
"/plugins/{name}": delete_PluginDelete,
"/nodes/{id}": delete_NodeDelete,
"/services/{id}": delete_ServiceDelete,
"/secrets/{id}": delete_SecretDelete,
"/configs/{id}": delete_ConfigDelete
         },
put: {
           "/containers/{id}/archive": put_PutContainerArchive,
"/volumes/{name}": put_VolumeUpdate
         },
head: {
           "/containers/{id}/archive": head_ContainerArchiveInfo,
"/_ping": head_SystemPingHead
         }
     }
     export type EndpointByMethod = typeof EndpointByMethod;
     // </EndpointByMethod>
     

    // <EndpointByMethod.Shorthands>
    export type GetEndpoints = EndpointByMethod["get"]
export type PostEndpoints = EndpointByMethod["post"]
export type DeleteEndpoints = EndpointByMethod["delete"]
export type PutEndpoints = EndpointByMethod["put"]
export type HeadEndpoints = EndpointByMethod["head"]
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
    post: {
          "/build": "binary",
"/images/create": "text",
"/images/load": "text",
"/plugins/create": "text"
        },
put: {
          "/containers/{id}/archive": "binary"
        }
    } as Partial<{ [M in keyof EndpointByMethod]: Partial<{ [P in keyof EndpointByMethod[M]]: RequestFormat }> }>;
    // </EndpointRequestFormats>
    

    // <EndpointParameterStyles>
    export type ParameterSerialization = { style: string; explode: boolean; allowReserved: boolean };
    export type EndpointParameterStyles = Partial<Record<"query" | "path" | "header" | "cookie", Record<string, ParameterSerialization>>>;
    /** OpenAPI parameter styles used by the built-in encoders. */
    export const endpointParameterStyles = {"get":{"/containers/json":{"query":{"all":{"style":"form","explode":true,"allowReserved":false},"limit":{"style":"form","explode":true,"allowReserved":false},"size":{"style":"form","explode":true,"allowReserved":false},"filters":{"style":"form","explode":true,"allowReserved":false}}},"/containers/{id}/json":{"query":{"size":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/top":{"query":{"ps_args":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/logs":{"query":{"follow":{"style":"form","explode":true,"allowReserved":false},"stdout":{"style":"form","explode":true,"allowReserved":false},"stderr":{"style":"form","explode":true,"allowReserved":false},"since":{"style":"form","explode":true,"allowReserved":false},"until":{"style":"form","explode":true,"allowReserved":false},"timestamps":{"style":"form","explode":true,"allowReserved":false},"tail":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/changes":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/export":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/stats":{"query":{"stream":{"style":"form","explode":true,"allowReserved":false},"one-shot":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/attach/ws":{"query":{"detachKeys":{"style":"form","explode":true,"allowReserved":false},"logs":{"style":"form","explode":true,"allowReserved":false},"stream":{"style":"form","explode":true,"allowReserved":false},"stdin":{"style":"form","explode":true,"allowReserved":false},"stdout":{"style":"form","explode":true,"allowReserved":false},"stderr":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/archive":{"query":{"path":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/images/json":{"query":{"all":{"style":"form","explode":true,"allowReserved":false},"filters":{"style":"form","explode":true,"allowReserved":false},"shared-size":{"style":"form","explode":true,"allowReserved":false},"digests":{"style":"form","explode":true,"allowReserved":false}}},"/images/{name}/json":{"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/images/{name}/history":{"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/images/search":{"query":{"term":{"style":"form","explode":true,"allowReserved":false},"limit":{"style":"form","explode":true,"allowReserved":false},"filters":{"style":"form","explode":true,"allowReserved":false}}},"/events":{"query":{"since":{"style":"form","explode":true,"allowReserved":false},"until":{"style":"form","explode":true,"allowReserved":false},"filters":{"style":"form","explode":true,"allowReserved":false}}},"/system/df":{"query":{"type":{"style":"form","explode":true,"allowReserved":false}}},"/images/{name}/get":{"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/images/get":{"query":{"names":{"style":"form","explode":false,"allowReserved":false}}},"/exec/{id}/json":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/volumes":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/volumes/{name}":{"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/networks":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/networks/{id}":{"query":{"verbose":{"style":"form","explode":true,"allowReserved":false},"scope":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/plugins":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/plugins/privileges":{"query":{"remote":{"style":"form","explode":true,"allowReserved":false}}},"/plugins/{name}/json":{"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/nodes":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/nodes/{id}":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/services":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false},"status":{"style":"form","explode":true,"allowReserved":false}}},"/services/{id}":{"query":{"insertDefaults":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/services/{id}/logs":{"query":{"details":{"style":"form","explode":true,"allowReserved":false},"follow":{"style":"form","explode":true,"allowReserved":false},"stdout":{"style":"form","explode":true,"allowReserved":false},"stderr":{"style":"form","explode":true,"allowReserved":false},"since":{"style":"form","explode":true,"allowReserved":false},"timestamps":{"style":"form","explode":true,"allowReserved":false},"tail":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/tasks":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/tasks/{id}":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/tasks/{id}/logs":{"query":{"details":{"style":"form","explode":true,"allowReserved":false},"follow":{"style":"form","explode":true,"allowReserved":false},"stdout":{"style":"form","explode":true,"allowReserved":false},"stderr":{"style":"form","explode":true,"allowReserved":false},"since":{"style":"form","explode":true,"allowReserved":false},"timestamps":{"style":"form","explode":true,"allowReserved":false},"tail":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/secrets":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/secrets/{id}":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/configs":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/configs/{id}":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/distribution/{name}/json":{"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}}},"post":{"/containers/create":{"query":{"name":{"style":"form","explode":true,"allowReserved":false},"platform":{"style":"form","explode":true,"allowReserved":false}}},"/containers/{id}/resize":{"query":{"h":{"style":"form","explode":true,"allowReserved":false},"w":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/start":{"query":{"detachKeys":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/stop":{"query":{"signal":{"style":"form","explode":true,"allowReserved":false},"t":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/restart":{"query":{"signal":{"style":"form","explode":true,"allowReserved":false},"t":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/kill":{"query":{"signal":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/update":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/rename":{"query":{"name":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/pause":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/unpause":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/attach":{"query":{"detachKeys":{"style":"form","explode":true,"allowReserved":false},"logs":{"style":"form","explode":true,"allowReserved":false},"stream":{"style":"form","explode":true,"allowReserved":false},"stdin":{"style":"form","explode":true,"allowReserved":false},"stdout":{"style":"form","explode":true,"allowReserved":false},"stderr":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/{id}/wait":{"query":{"condition":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/containers/prune":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/build":{"query":{"dockerfile":{"style":"form","explode":true,"allowReserved":false},"t":{"style":"form","explode":true,"allowReserved":false},"extrahosts":{"style":"form","explode":true,"allowReserved":false},"remote":{"style":"form","explode":true,"allowReserved":false},"q":{"style":"form","explode":true,"allowReserved":false},"nocache":{"style":"form","explode":true,"allowReserved":false},"cachefrom":{"style":"form","explode":true,"allowReserved":false},"pull":{"style":"form","explode":true,"allowReserved":false},"rm":{"style":"form","explode":true,"allowReserved":false},"forcerm":{"style":"form","explode":true,"allowReserved":false},"memory":{"style":"form","explode":true,"allowReserved":false},"memswap":{"style":"form","explode":true,"allowReserved":false},"cpushares":{"style":"form","explode":true,"allowReserved":false},"cpusetcpus":{"style":"form","explode":true,"allowReserved":false},"cpuperiod":{"style":"form","explode":true,"allowReserved":false},"cpuquota":{"style":"form","explode":true,"allowReserved":false},"buildargs":{"style":"form","explode":true,"allowReserved":false},"shmsize":{"style":"form","explode":true,"allowReserved":false},"squash":{"style":"form","explode":true,"allowReserved":false},"labels":{"style":"form","explode":true,"allowReserved":false},"networkmode":{"style":"form","explode":true,"allowReserved":false},"platform":{"style":"form","explode":true,"allowReserved":false},"target":{"style":"form","explode":true,"allowReserved":false},"outputs":{"style":"form","explode":true,"allowReserved":false}},"header":{"Content-type":{"style":"simple","explode":false,"allowReserved":false},"X-Registry-Config":{"style":"simple","explode":false,"allowReserved":false}}},"/build/prune":{"query":{"keep-storage":{"style":"form","explode":true,"allowReserved":false},"all":{"style":"form","explode":true,"allowReserved":false},"filters":{"style":"form","explode":true,"allowReserved":false}}},"/images/create":{"query":{"fromImage":{"style":"form","explode":true,"allowReserved":false},"fromSrc":{"style":"form","explode":true,"allowReserved":false},"repo":{"style":"form","explode":true,"allowReserved":false},"tag":{"style":"form","explode":true,"allowReserved":false},"message":{"style":"form","explode":true,"allowReserved":false},"changes":{"style":"form","explode":false,"allowReserved":false},"platform":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Registry-Auth":{"style":"simple","explode":false,"allowReserved":false}}},"/images/{name}/push":{"query":{"tag":{"style":"form","explode":true,"allowReserved":false}},"path":{"name":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Registry-Auth":{"style":"simple","explode":false,"allowReserved":false}}},"/images/{name}/tag":{"query":{"repo":{"style":"form","explode":true,"allowReserved":false},"tag":{"style":"form","explode":true,"allowReserved":false}},"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/images/prune":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/commit":{"query":{"container":{"style":"form","explode":true,"allowReserved":false},"repo":{"style":"form","explode":true,"allowReserved":false},"tag":{"style":"form","explode":true,"allowReserved":false},"comment":{"style":"form","explode":true,"allowReserved":false},"author":{"style":"form","explode":true,"allowReserved":false},"pause":{"style":"form","explode":true,"allowReserved":false},"changes":{"style":"form","explode":true,"allowReserved":false}}},"/images/load":{"query":{"quiet":{"style":"form","explode":true,"allowReserved":false}}},"/containers/{id}/exec":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/exec/{id}/start":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/exec/{id}/resize":{"query":{"h":{"style":"form","explode":true,"allowReserved":false},"w":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/volumes/prune":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/networks/{id}/connect":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/networks/{id}/disconnect":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/networks/prune":{"query":{"filters":{"style":"form","explode":true,"allowReserved":false}}},"/plugins/pull":{"query":{"remote":{"style":"form","explode":true,"allowReserved":false},"name":{"style":"form","explode":true,"allowReserved":false}},"header":{"X-Registry-Auth":{"style":"simple","explode":false,"allowReserved":false}}},"/plugins/{name}/enable":{"query":{"timeout":{"style":"form","explode":true,"allowReserved":false}},"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/plugins/{name}/disable":{"query":{"force":{"style":"form","explode":true,"allowReserved":false}},"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/plugins/{name}/upgrade":{"query":{"remote":{"style":"form","explode":true,"allowReserved":false}},"path":{"name":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Registry-Auth":{"style":"simple","explode":false,"allowReserved":false}}},"/plugins/create":{"query":{"name":{"style":"form","explode":true,"allowReserved":false}}},"/plugins/{name}/push":{"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/plugins/{name}/set":{"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/nodes/{id}/update":{"query":{"version":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/swarm/leave":{"query":{"force":{"style":"form","explode":true,"allowReserved":false}}},"/swarm/update":{"query":{"version":{"style":"form","explode":true,"allowReserved":false},"rotateWorkerToken":{"style":"form","explode":true,"allowReserved":false},"rotateManagerToken":{"style":"form","explode":true,"allowReserved":false},"rotateManagerUnlockKey":{"style":"form","explode":true,"allowReserved":false}}},"/services/create":{"header":{"X-Registry-Auth":{"style":"simple","explode":false,"allowReserved":false}}},"/services/{id}/update":{"query":{"version":{"style":"form","explode":true,"allowReserved":false},"registryAuthFrom":{"style":"form","explode":true,"allowReserved":false},"rollback":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}},"header":{"X-Registry-Auth":{"style":"simple","explode":false,"allowReserved":false}}},"/secrets/{id}/update":{"query":{"version":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/configs/{id}/update":{"query":{"version":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}}},"delete":{"/containers/{id}":{"query":{"v":{"style":"form","explode":true,"allowReserved":false},"force":{"style":"form","explode":true,"allowReserved":false},"link":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/images/{name}":{"query":{"force":{"style":"form","explode":true,"allowReserved":false},"noprune":{"style":"form","explode":true,"allowReserved":false}},"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/volumes/{name}":{"query":{"force":{"style":"form","explode":true,"allowReserved":false}},"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/networks/{id}":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/plugins/{name}":{"query":{"force":{"style":"form","explode":true,"allowReserved":false}},"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}},"/nodes/{id}":{"query":{"force":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/services/{id}":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/secrets/{id}":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/configs/{id}":{"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}}},"put":{"/containers/{id}/archive":{"query":{"path":{"style":"form","explode":true,"allowReserved":false},"noOverwriteDirNonDir":{"style":"form","explode":true,"allowReserved":false},"copyUIDGID":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}},"/volumes/{name}":{"query":{"version":{"style":"form","explode":true,"allowReserved":false}},"path":{"name":{"style":"simple","explode":false,"allowReserved":false}}}},"head":{"/containers/{id}/archive":{"query":{"path":{"style":"form","explode":true,"allowReserved":false}},"path":{"id":{"style":"simple","explode":false,"allowReserved":false}}}}} as Partial<Record<string, Partial<Record<string, EndpointParameterStyles>>>>;
    // </EndpointParameterStyles>
    

    // <EndpointResponseFormats>
    /** Non-json response body modes; missing entries default to `"json"`. SSE skips JSON parse + output validation. */
    export const endpointResponseFormats = {
    
    } as Partial<{ [M in keyof EndpointByMethod]: Partial<{ [P in keyof EndpointByMethod[M]]: ResponseFormat }> }>;
    // </EndpointResponseFormats>
    

    // <EndpointSecurityRequirements>
    /** OpenAPI security requirements applied when an endpoint has no explicit entry. */
    export const defaultSecurityRequirements = [] as SecurityRequirements;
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
    
// <ApiClient.head>
    head<Path extends keyof HeadEndpoints, TEndpoint extends HeadEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    head<Path extends keyof HeadEndpoints, TEndpoint extends HeadEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    head<Path extends keyof HeadEndpoints>(
      path: Path,
      ...params: [config?: unknown]
    ): Promise<unknown> {
        return this.request("head", path, params[0] as never) as Promise<unknown>;
    }
    // </ApiClient.head>
    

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

  