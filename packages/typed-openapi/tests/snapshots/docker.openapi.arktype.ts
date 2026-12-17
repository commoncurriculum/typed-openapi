
  import { type } from "arktype";

// <Schemas>
export const Port = /* @__PURE__ */ type({ "IP?": type("string"), PrivatePort: type("number.integer"), "PublicPort?": type("number.integer"), Type: type.enumerated("tcp", "udp", "sctp") }).onUndeclaredKey("reject");
export type Port = typeof Port.infer;

export const MountPoint = /* @__PURE__ */ type({ Type: type.enumerated("bind", "volume", "tmpfs", "npipe", "cluster"), Name: type("string"), Source: type("string"), Destination: type("string"), Driver: type("string"), Mode: type("string"), RW: type("boolean"), Propagation: type("string") }).partial().onUndeclaredKey("reject");
export type MountPoint = typeof MountPoint.infer;

export const DeviceMapping = /* @__PURE__ */ type({ PathOnHost: type("string"), PathInContainer: type("string"), CgroupPermissions: type("string") }).partial().onUndeclaredKey("reject");
export type DeviceMapping = typeof DeviceMapping.infer;

export const DeviceRequest = /* @__PURE__ */ type({ Driver: type("string"), Count: type("number.integer"), DeviceIDs: type("string").array(), Capabilities: type("string").array().array(), Options: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject");
export type DeviceRequest = typeof DeviceRequest.infer;

export const ThrottleDevice = /* @__PURE__ */ type({ Path: type("string"), Rate: type("number.integer >= 0") }).partial().onUndeclaredKey("reject");
export type ThrottleDevice = typeof ThrottleDevice.infer;

export const Mount = /* @__PURE__ */ type({ Target: type("string"), Source: type("string"), Type: type.enumerated("bind", "volume", "tmpfs", "npipe", "cluster"), ReadOnly: type("boolean"), Consistency: type("string"), BindOptions: type({ Propagation: type.enumerated("private", "rprivate", "shared", "rshared", "slave", "rslave"), NonRecursive: "boolean = false", CreateMountpoint: "boolean = false" }).partial().onUndeclaredKey("reject"), VolumeOptions: type({ NoCopy: "boolean = false", Labels: type({ "[string]": type("string") }), DriverConfig: type({ Name: type("string"), Options: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject"), TmpfsOptions: type({ SizeBytes: type("number.integer"), Mode: type("number.integer") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type Mount = typeof Mount.infer;

export const RestartPolicy = /* @__PURE__ */ type({ Name: type.enumerated("", "no", "always", "unless-stopped", "on-failure"), MaximumRetryCount: type("number.integer") }).partial().onUndeclaredKey("reject");
export type RestartPolicy = typeof RestartPolicy.infer;

export const Resources = /* @__PURE__ */ type({ CpuShares: type("number.integer"), Memory: "number.integer = 0", CgroupParent: type("string"), BlkioWeight: type("0 <= number.integer <= 1000"), BlkioWeightDevice: type({ Path: type("string"), Weight: type("number.integer >= 0") }).partial().onUndeclaredKey("reject").array(), BlkioDeviceReadBps: ThrottleDevice.array(), BlkioDeviceWriteBps: ThrottleDevice.array(), BlkioDeviceReadIOps: ThrottleDevice.array(), BlkioDeviceWriteIOps: ThrottleDevice.array(), CpuPeriod: type("number.integer"), CpuQuota: type("number.integer"), CpuRealtimePeriod: type("number.integer"), CpuRealtimeRuntime: type("number.integer"), CpusetCpus: type("string"), CpusetMems: type("string"), Devices: DeviceMapping.array(), DeviceCgroupRules: type("string").array(), DeviceRequests: DeviceRequest.array(), KernelMemoryTCP: type("number.integer"), MemoryReservation: type("number.integer"), MemorySwap: type("number.integer"), MemorySwappiness: type("0 <= number.integer <= 100"), NanoCpus: type("number.integer"), OomKillDisable: type("boolean"), Init: type("boolean").or(type("null")), PidsLimit: type("number.integer").or(type("null")), Ulimits: type({ Name: type("string"), Soft: type("number.integer"), Hard: type("number.integer") }).partial().onUndeclaredKey("reject").array(), CpuCount: type("number.integer"), CpuPercent: type("number.integer"), IOMaximumIOps: type("number.integer"), IOMaximumBandwidth: type("number.integer") }).partial().onUndeclaredKey("reject");
export type Resources = typeof Resources.infer;

export const Limit = /* @__PURE__ */ type({ NanoCPUs: type("number.integer"), MemoryBytes: type("number.integer"), Pids: "number.integer = 0" }).partial().onUndeclaredKey("reject");
export type Limit = typeof Limit.infer;

export const GenericResources = /* @__PURE__ */ type({ NamedResourceSpec: type({ Kind: type("string"), Value: type("string") }).partial().onUndeclaredKey("reject"), DiscreteResourceSpec: type({ Kind: type("string"), Value: type("number.integer") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject").array();
export type GenericResources = typeof GenericResources.infer;

export const ResourceObject = /* @__PURE__ */ type({ NanoCPUs: type("number.integer"), MemoryBytes: type("number.integer"), GenericResources: GenericResources }).partial().onUndeclaredKey("reject");
export type ResourceObject = typeof ResourceObject.infer;

export const HealthConfig = /* @__PURE__ */ type({ Test: type("string").array(), Interval: type("number.integer"), Timeout: type("number.integer"), Retries: type("number.integer"), StartPeriod: type("number.integer") }).partial().onUndeclaredKey("reject");
export type HealthConfig = typeof HealthConfig.infer;

export const HealthcheckResult = /* @__PURE__ */ type({ Start: type("string.date"), End: type("string"), ExitCode: type("number.integer"), Output: type("string") }).partial().onUndeclaredKey("reject").or(type("null"));
export type HealthcheckResult = typeof HealthcheckResult.infer;

export const Health = /* @__PURE__ */ type({ Status: type.enumerated("none", "starting", "healthy", "unhealthy"), FailingStreak: type("number.integer"), Log: HealthcheckResult.array() }).partial().onUndeclaredKey("reject").or(type("null"));
export type Health = typeof Health.infer;

export const PortBinding = /* @__PURE__ */ type({ HostIp: type("string"), HostPort: type("string") }).partial().onUndeclaredKey("reject");
export type PortBinding = typeof PortBinding.infer;

export const PortMap = /* @__PURE__ */ type({ "[string]": PortBinding.array().or(type("null")) });
export type PortMap = typeof PortMap.infer;

export const HostConfig = /* @__PURE__ */ Resources.onUndeclaredKey("ignore").and(type({ Binds: type("string").array(), ContainerIDFile: type("string"), LogConfig: type({ Type: type.enumerated("json-file", "syslog", "journald", "gelf", "fluentd", "awslogs", "splunk", "etwlogs", "none"), Config: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject"), NetworkMode: type("string"), PortBindings: PortMap, RestartPolicy: RestartPolicy, AutoRemove: type("boolean"), VolumeDriver: type("string"), VolumesFrom: type("string").array(), Mounts: Mount.array(), ConsoleSize: type("number.integer >= 0").array().or(type("null")), Annotations: type({ "[string]": type("string") }), CapAdd: type("string").array(), CapDrop: type("string").array(), CgroupnsMode: type.enumerated("private", "host"), Dns: type("string").array(), DnsOptions: type("string").array(), DnsSearch: type("string").array(), ExtraHosts: type("string").array(), GroupAdd: type("string").array(), IpcMode: type("string"), Cgroup: type("string"), Links: type("string").array(), OomScoreAdj: type("number.integer"), PidMode: type("string"), Privileged: type("boolean"), PublishAllPorts: type("boolean"), ReadonlyRootfs: type("boolean"), SecurityOpt: type("string").array(), StorageOpt: type({ "[string]": type("string") }), Tmpfs: type({ "[string]": type("string") }), UTSMode: type("string"), UsernsMode: type("string"), ShmSize: type("number.integer >= 0"), Sysctls: type({ "[string]": type("string") }), Runtime: type("string"), Isolation: type.enumerated("default", "process", "hyperv"), MaskedPaths: type("string").array(), ReadonlyPaths: type("string").array() }).partial().onUndeclaredKey("reject").onUndeclaredKey("ignore")).onUndeclaredKey("reject");
export type HostConfig = typeof HostConfig.infer;

export const ContainerConfig = /* @__PURE__ */ type({ Hostname: type("string"), Domainname: type("string"), User: type("string"), AttachStdin: "boolean = false", AttachStdout: "boolean = true", AttachStderr: "boolean = true", ExposedPorts: type({ "[string]": type({  }).partial().onUndeclaredKey("reject") }).or(type("null")), Tty: "boolean = false", OpenStdin: "boolean = false", StdinOnce: "boolean = false", Env: type("string").array(), Cmd: type("string").array(), Healthcheck: HealthConfig, ArgsEscaped: type("boolean").or(type("null")), Image: type("string"), Volumes: type({ "[string]": type({  }).partial().onUndeclaredKey("reject") }), WorkingDir: type("string"), Entrypoint: type("string").array(), NetworkDisabled: type("boolean").or(type("null")), MacAddress: type("string").or(type("null")), OnBuild: type("string").array().or(type("null")), Labels: type({ "[string]": type("string") }), StopSignal: type("string").or(type("null")), StopTimeout: type("number.integer").or(type("null")), Shell: type("string").array().or(type("null")) }).partial().onUndeclaredKey("reject");
export type ContainerConfig = typeof ContainerConfig.infer;

export const EndpointIPAMConfig = /* @__PURE__ */ type({ IPv4Address: type("string"), IPv6Address: type("string"), LinkLocalIPs: type("string").array() }).partial().onUndeclaredKey("reject").or(type("null"));
export type EndpointIPAMConfig = typeof EndpointIPAMConfig.infer;

export const EndpointSettings = /* @__PURE__ */ type({ IPAMConfig: EndpointIPAMConfig, Links: type("string").array(), Aliases: type("string").array(), NetworkID: type("string"), EndpointID: type("string"), Gateway: type("string"), IPAddress: type("string"), IPPrefixLen: type("number.integer"), IPv6Gateway: type("string"), GlobalIPv6Address: type("string"), GlobalIPv6PrefixLen: type("number.integer"), MacAddress: type("string"), DriverOpts: type({ "[string]": type("string") }).or(type("null")) }).partial().onUndeclaredKey("reject");
export type EndpointSettings = typeof EndpointSettings.infer;

export const NetworkingConfig = /* @__PURE__ */ type({ EndpointsConfig: type({ "[string]": EndpointSettings }) }).partial().onUndeclaredKey("reject");
export type NetworkingConfig = typeof NetworkingConfig.infer;

export const Address = /* @__PURE__ */ type({ Addr: type("string"), PrefixLen: type("number.integer") }).partial().onUndeclaredKey("reject");
export type Address = typeof Address.infer;

export const NetworkSettings = /* @__PURE__ */ type({ Bridge: type("string"), SandboxID: type("string"), HairpinMode: type("boolean"), LinkLocalIPv6Address: type("string"), LinkLocalIPv6PrefixLen: type("number.integer"), Ports: PortMap, SandboxKey: type("string"), SecondaryIPAddresses: Address.array().or(type("null")), SecondaryIPv6Addresses: Address.array().or(type("null")), EndpointID: type("string"), Gateway: type("string"), GlobalIPv6Address: type("string"), GlobalIPv6PrefixLen: type("number.integer"), IPAddress: type("string"), IPPrefixLen: type("number.integer"), IPv6Gateway: type("string"), MacAddress: type("string"), Networks: type({ "[string]": EndpointSettings }) }).partial().onUndeclaredKey("reject");
export type NetworkSettings = typeof NetworkSettings.infer;

export const GraphDriverData = /* @__PURE__ */ type({ Name: type("string"), Data: type({ "[string]": type("string") }) }).onUndeclaredKey("reject");
export type GraphDriverData = typeof GraphDriverData.infer;

export const ChangeType = /* @__PURE__ */ type.enumerated(0, 1, 2);
export type ChangeType = typeof ChangeType.infer;

export const FilesystemChange = /* @__PURE__ */ type({ Path: type("string"), Kind: ChangeType }).onUndeclaredKey("reject");
export type FilesystemChange = typeof FilesystemChange.infer;

export const ImageInspect = /* @__PURE__ */ type({ Id: type("string"), RepoTags: type("string").array(), RepoDigests: type("string").array(), Parent: type("string"), Comment: type("string"), Created: type("string"), Container: type("string"), ContainerConfig: ContainerConfig, DockerVersion: type("string"), Author: type("string"), Config: ContainerConfig, Architecture: type("string"), Variant: type("string").or(type("null")), Os: type("string"), OsVersion: type("string").or(type("null")), Size: type("number.integer"), VirtualSize: type("number.integer"), GraphDriver: GraphDriverData, RootFS: type({ Type: type("string"), "Layers?": type("string").array() }).onUndeclaredKey("reject"), Metadata: type({ LastTagTime: type("string").or(type("null")) }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type ImageInspect = typeof ImageInspect.infer;

export const ImageSummary = /* @__PURE__ */ type({ Id: type("string"), ParentId: type("string"), RepoTags: type("string").array(), RepoDigests: type("string").array(), Created: type("number.integer"), Size: type("number.integer"), SharedSize: type("number.integer"), "VirtualSize?": type("number.integer"), Labels: type({ "[string]": type("string") }), Containers: type("number.integer") }).onUndeclaredKey("reject");
export type ImageSummary = typeof ImageSummary.infer;

export const AuthConfig = /* @__PURE__ */ type({ username: type("string"), password: type("string"), email: type("string"), serveraddress: type("string") }).partial().onUndeclaredKey("reject");
export type AuthConfig = typeof AuthConfig.infer;

export const ProcessConfig = /* @__PURE__ */ type({ privileged: type("boolean"), user: type("string"), tty: type("boolean"), entrypoint: type("string"), arguments: type("string").array() }).partial().onUndeclaredKey("reject");
export type ProcessConfig = typeof ProcessConfig.infer;

export const ObjectVersion = /* @__PURE__ */ type({ Index: type("number.integer") }).partial().onUndeclaredKey("reject");
export type ObjectVersion = typeof ObjectVersion.infer;

export const Topology = /* @__PURE__ */ type({ "[string]": type("string") });
export type Topology = typeof Topology.infer;

export const ClusterVolumeSpec = /* @__PURE__ */ type({ Group: type("string"), AccessMode: type({ Scope: type.enumerated("single", "multi"), Sharing: type.enumerated("none", "readonly", "onewriter", "all"), MountVolume: type({  }).partial().onUndeclaredKey("reject"), Secrets: type({ Key: type("string"), Secret: type("string") }).partial().onUndeclaredKey("reject").array(), AccessibilityRequirements: type({ Requisite: Topology.array(), Preferred: Topology.array() }).partial().onUndeclaredKey("reject"), CapacityRange: type({ RequiredBytes: type("number.integer"), LimitBytes: type("number.integer") }).partial().onUndeclaredKey("reject"), Availability: type.enumerated("active", "pause", "drain") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type ClusterVolumeSpec = typeof ClusterVolumeSpec.infer;

export const ClusterVolume = /* @__PURE__ */ type({ ID: type("string"), Version: ObjectVersion, CreatedAt: type("string"), UpdatedAt: type("string"), Spec: ClusterVolumeSpec, Info: type({ CapacityBytes: type("number.integer"), VolumeContext: type({ "[string]": type("string") }), VolumeID: type("string"), AccessibleTopology: Topology.array() }).partial().onUndeclaredKey("reject"), PublishStatus: type({ NodeID: type("string"), State: type.enumerated("pending-publish", "published", "pending-node-unpublish", "pending-controller-unpublish"), PublishContext: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject").array() }).partial().onUndeclaredKey("reject");
export type ClusterVolume = typeof ClusterVolume.infer;

export const Volume = /* @__PURE__ */ type({ Name: type("string"), Driver: type("string"), Mountpoint: type("string"), "CreatedAt?": type("string"), "Status?": type({ "[string]": type({  }).partial().onUndeclaredKey("reject") }), Labels: type({ "[string]": type("string") }), Scope: type.enumerated("local", "global"), "ClusterVolume?": ClusterVolume, Options: type({ "[string]": type("string") }), "UsageData?": type({ Size: "number.integer = -1", RefCount: "number.integer = -1" }).onUndeclaredKey("reject").or(type("null")) }).onUndeclaredKey("reject");
export type Volume = typeof Volume.infer;

export const VolumeCreateOptions = /* @__PURE__ */ type({ Name: type("string"), Driver: "string = \"local\"", DriverOpts: type({ "[string]": type("string") }), Labels: type({ "[string]": type("string") }), ClusterVolumeSpec: ClusterVolumeSpec }).partial().onUndeclaredKey("reject");
export type VolumeCreateOptions = typeof VolumeCreateOptions.infer;

export const VolumeListResponse = /* @__PURE__ */ type({ Volumes: Volume.array(), Warnings: type("string").array() }).partial().onUndeclaredKey("reject");
export type VolumeListResponse = typeof VolumeListResponse.infer;

export const IPAMConfig = /* @__PURE__ */ type({ Subnet: type("string"), IPRange: type("string"), Gateway: type("string"), AuxiliaryAddresses: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject");
export type IPAMConfig = typeof IPAMConfig.infer;

export const IPAM = /* @__PURE__ */ type({ Driver: "string = \"default\"", Config: IPAMConfig.array(), Options: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject");
export type IPAM = typeof IPAM.infer;

export const NetworkContainer = /* @__PURE__ */ type({ Name: type("string"), EndpointID: type("string"), MacAddress: type("string"), IPv4Address: type("string"), IPv6Address: type("string") }).partial().onUndeclaredKey("reject");
export type NetworkContainer = typeof NetworkContainer.infer;

export const Network = /* @__PURE__ */ type({ Name: type("string"), Id: type("string"), Created: type("string"), Scope: type("string"), Driver: type("string"), EnableIPv6: type("boolean"), IPAM: IPAM, Internal: type("boolean"), Attachable: type("boolean"), Ingress: type("boolean"), Containers: type({ "[string]": NetworkContainer }), Options: type({ "[string]": type("string") }), Labels: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject");
export type Network = typeof Network.infer;

export const ErrorDetail = /* @__PURE__ */ type({ code: type("number.integer"), message: type("string") }).partial().onUndeclaredKey("reject");
export type ErrorDetail = typeof ErrorDetail.infer;

export const ProgressDetail = /* @__PURE__ */ type({ current: type("number.integer"), total: type("number.integer") }).partial().onUndeclaredKey("reject");
export type ProgressDetail = typeof ProgressDetail.infer;

export const ImageID = /* @__PURE__ */ type({ ID: type("string") }).partial().onUndeclaredKey("reject");
export type ImageID = typeof ImageID.infer;

export const BuildInfo = /* @__PURE__ */ type({ id: type("string"), stream: type("string"), error: type("string"), errorDetail: ErrorDetail, status: type("string"), progress: type("string"), progressDetail: ProgressDetail, aux: ImageID }).partial().onUndeclaredKey("reject");
export type BuildInfo = typeof BuildInfo.infer;

export const BuildCache = /* @__PURE__ */ type({ ID: type("string"), Parent: type("string").or(type("null")), Parents: type("string").array().or(type("null")), Type: type.enumerated("internal", "frontend", "source.local", "source.git.checkout", "exec.cachemount", "regular"), Description: type("string"), InUse: type("boolean"), Shared: type("boolean"), Size: type("number.integer"), CreatedAt: type("string"), LastUsedAt: type("string").or(type("null")), UsageCount: type("number.integer") }).partial().onUndeclaredKey("reject");
export type BuildCache = typeof BuildCache.infer;

export const CreateImageInfo = /* @__PURE__ */ type({ id: type("string"), error: type("string"), errorDetail: ErrorDetail, status: type("string"), progress: type("string"), progressDetail: ProgressDetail }).partial().onUndeclaredKey("reject");
export type CreateImageInfo = typeof CreateImageInfo.infer;

export const PushImageInfo = /* @__PURE__ */ type({ error: type("string"), status: type("string"), progress: type("string"), progressDetail: ProgressDetail }).partial().onUndeclaredKey("reject");
export type PushImageInfo = typeof PushImageInfo.infer;

export const ErrorResponse = /* @__PURE__ */ type({ message: type("string") }).onUndeclaredKey("reject");
export type ErrorResponse = typeof ErrorResponse.infer;

export const IdResponse = /* @__PURE__ */ type({ Id: type("string") }).onUndeclaredKey("reject");
export type IdResponse = typeof IdResponse.infer;

export const PluginMount = /* @__PURE__ */ type({ Name: type("string"), Description: type("string"), Settable: type("string").array(), Source: type("string"), Destination: type("string"), Type: type("string"), Options: type("string").array() }).onUndeclaredKey("reject");
export type PluginMount = typeof PluginMount.infer;

export const PluginDevice = /* @__PURE__ */ type({ Name: type("string"), Description: type("string"), Settable: type("string").array(), Path: type("string") }).onUndeclaredKey("reject");
export type PluginDevice = typeof PluginDevice.infer;

export const PluginEnv = /* @__PURE__ */ type({ Name: type("string"), Description: type("string"), Settable: type("string").array(), Value: type("string") }).onUndeclaredKey("reject");
export type PluginEnv = typeof PluginEnv.infer;

export const PluginInterfaceType = /* @__PURE__ */ type({ Prefix: type("string"), Capability: type("string"), Version: type("string") }).onUndeclaredKey("reject");
export type PluginInterfaceType = typeof PluginInterfaceType.infer;

export const PluginPrivilege = /* @__PURE__ */ type({ Name: type("string"), Description: type("string"), Value: type("string").array() }).partial().onUndeclaredKey("reject");
export type PluginPrivilege = typeof PluginPrivilege.infer;

export const Plugin = /* @__PURE__ */ type({ "Id?": type("string"), Name: type("string"), Enabled: type("boolean"), Settings: type({ Mounts: PluginMount.array(), Env: type("string").array(), Args: type("string").array(), Devices: PluginDevice.array() }).onUndeclaredKey("reject"), "PluginReference?": type("string"), Config: type({ "DockerVersion?": type("string"), Description: type("string"), Documentation: type("string"), Interface: type({ Types: PluginInterfaceType.array(), Socket: type("string"), "ProtocolScheme?": type.enumerated("", "moby.plugins.http/v1") }).onUndeclaredKey("reject"), Entrypoint: type("string").array(), WorkDir: type("string"), "User?": type({ UID: type("number.integer"), GID: type("number.integer") }).partial().onUndeclaredKey("reject"), Network: type({ Type: type("string") }).onUndeclaredKey("reject"), Linux: type({ Capabilities: type("string").array(), AllowAllDevices: type("boolean"), Devices: PluginDevice.array() }).onUndeclaredKey("reject"), PropagatedMount: type("string"), IpcHost: type("boolean"), PidHost: type("boolean"), Mounts: PluginMount.array(), Env: PluginEnv.array(), Args: type({ Name: type("string"), Description: type("string"), Settable: type("string").array(), Value: type("string").array() }).onUndeclaredKey("reject"), "rootfs?": type({ type: type("string"), diff_ids: type("string").array() }).partial().onUndeclaredKey("reject") }).onUndeclaredKey("reject") }).onUndeclaredKey("reject");
export type Plugin = typeof Plugin.infer;

export const NodeSpec = /* @__PURE__ */ type({ Name: type("string"), Labels: type({ "[string]": type("string") }), Role: type.enumerated("worker", "manager"), Availability: type.enumerated("active", "pause", "drain") }).partial().onUndeclaredKey("reject");
export type NodeSpec = typeof NodeSpec.infer;

export const Platform = /* @__PURE__ */ type({ Architecture: type("string"), OS: type("string") }).partial().onUndeclaredKey("reject");
export type Platform = typeof Platform.infer;

export const EngineDescription = /* @__PURE__ */ type({ EngineVersion: type("string"), Labels: type({ "[string]": type("string") }), Plugins: type({ Type: type("string"), Name: type("string") }).partial().onUndeclaredKey("reject").array() }).partial().onUndeclaredKey("reject");
export type EngineDescription = typeof EngineDescription.infer;

export const TLSInfo = /* @__PURE__ */ type({ TrustRoot: type("string"), CertIssuerSubject: type("string"), CertIssuerPublicKey: type("string") }).partial().onUndeclaredKey("reject");
export type TLSInfo = typeof TLSInfo.infer;

export const NodeDescription = /* @__PURE__ */ type({ Hostname: type("string"), Platform: Platform, Resources: ResourceObject, Engine: EngineDescription, TLSInfo: TLSInfo }).partial().onUndeclaredKey("reject");
export type NodeDescription = typeof NodeDescription.infer;

export const NodeState = /* @__PURE__ */ type.enumerated("unknown", "down", "ready", "disconnected");
export type NodeState = typeof NodeState.infer;

export const NodeStatus = /* @__PURE__ */ type({ State: NodeState, Message: type("string"), Addr: type("string") }).partial().onUndeclaredKey("reject");
export type NodeStatus = typeof NodeStatus.infer;

export const Reachability = /* @__PURE__ */ type.enumerated("unknown", "unreachable", "reachable");
export type Reachability = typeof Reachability.infer;

export const ManagerStatus = /* @__PURE__ */ type({ Leader: "boolean = false", Reachability: Reachability, Addr: type("string") }).partial().onUndeclaredKey("reject").or(type("null"));
export type ManagerStatus = typeof ManagerStatus.infer;

export const Node = /* @__PURE__ */ type({ ID: type("string"), Version: ObjectVersion, CreatedAt: type("string"), UpdatedAt: type("string"), Spec: NodeSpec, Description: NodeDescription, Status: NodeStatus, ManagerStatus: ManagerStatus }).partial().onUndeclaredKey("reject");
export type Node = typeof Node.infer;

export const SwarmSpec = /* @__PURE__ */ type({ Name: type("string"), Labels: type({ "[string]": type("string") }), Orchestration: type({ TaskHistoryRetentionLimit: type("number.integer") }).partial().onUndeclaredKey("reject").or(type("null")), Raft: type({ SnapshotInterval: type("number.integer"), KeepOldSnapshots: type("number.integer"), LogEntriesForSlowFollowers: type("number.integer"), ElectionTick: type("number.integer"), HeartbeatTick: type("number.integer") }).partial().onUndeclaredKey("reject"), Dispatcher: type({ HeartbeatPeriod: type("number.integer") }).partial().onUndeclaredKey("reject").or(type("null")), CAConfig: type({ NodeCertExpiry: type("number.integer"), ExternalCAs: type({ Protocol: type("'cfssl'"), URL: type("string"), Options: type({ "[string]": type("string") }), CACert: type("string") }).partial().onUndeclaredKey("reject").array(), SigningCACert: type("string"), SigningCAKey: type("string"), ForceRotate: type("number.integer") }).partial().onUndeclaredKey("reject").or(type("null")), EncryptionConfig: type({ AutoLockManagers: type("boolean") }).partial().onUndeclaredKey("reject"), TaskDefaults: type({ LogDriver: type({ Name: type("string"), Options: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type SwarmSpec = typeof SwarmSpec.infer;

export const ClusterInfo = /* @__PURE__ */ type({ ID: type("string"), Version: ObjectVersion, CreatedAt: type("string"), UpdatedAt: type("string"), Spec: SwarmSpec, TLSInfo: TLSInfo, RootRotationInProgress: type("boolean"), DataPathPort: type("number.integer"), DefaultAddrPool: type("string").array(), SubnetSize: type("number.integer <= 29") }).partial().onUndeclaredKey("reject").or(type("null"));
export type ClusterInfo = typeof ClusterInfo.infer;

export const JoinTokens = /* @__PURE__ */ type({ Worker: type("string"), Manager: type("string") }).partial().onUndeclaredKey("reject");
export type JoinTokens = typeof JoinTokens.infer;

export const Swarm = /* @__PURE__ */ ClusterInfo.onUndeclaredKey("ignore").and(type({ JoinTokens: JoinTokens }).partial().onUndeclaredKey("reject").onUndeclaredKey("ignore")).onUndeclaredKey("reject");
export type Swarm = typeof Swarm.infer;

export const NetworkAttachmentConfig = /* @__PURE__ */ type({ Target: type("string"), Aliases: type("string").array(), DriverOpts: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject");
export type NetworkAttachmentConfig = typeof NetworkAttachmentConfig.infer;

export const TaskSpec = /* @__PURE__ */ type({ PluginSpec: type({ Name: type("string"), Remote: type("string"), Disabled: type("boolean"), PluginPrivilege: PluginPrivilege.array() }).partial().onUndeclaredKey("reject"), ContainerSpec: type({ Image: type("string"), Labels: type({ "[string]": type("string") }), Command: type("string").array(), Args: type("string").array(), Hostname: type("string"), Env: type("string").array(), Dir: type("string"), User: type("string"), Groups: type("string").array(), Privileges: type({ CredentialSpec: type({ Config: type("string"), File: type("string"), Registry: type("string") }).partial().onUndeclaredKey("reject"), SELinuxContext: type({ Disable: type("boolean"), User: type("string"), Role: type("string"), Type: type("string"), Level: type("string") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject"), TTY: type("boolean"), OpenStdin: type("boolean"), ReadOnly: type("boolean"), Mounts: Mount.array(), StopSignal: type("string"), StopGracePeriod: type("number.integer"), HealthCheck: HealthConfig, Hosts: type("string").array(), DNSConfig: type({ Nameservers: type("string").array(), Search: type("string").array(), Options: type("string").array() }).partial().onUndeclaredKey("reject"), Secrets: type({ File: type({ Name: type("string"), UID: type("string"), GID: type("string"), Mode: type("number.integer") }).partial().onUndeclaredKey("reject"), SecretID: type("string"), SecretName: type("string") }).partial().onUndeclaredKey("reject").array(), Configs: type({ File: type({ Name: type("string"), UID: type("string"), GID: type("string"), Mode: type("number.integer") }).partial().onUndeclaredKey("reject"), Runtime: type({  }).partial().onUndeclaredKey("reject"), ConfigID: type("string"), ConfigName: type("string") }).partial().onUndeclaredKey("reject").array(), Isolation: type.enumerated("default", "process", "hyperv"), Init: type("boolean").or(type("null")), Sysctls: type({ "[string]": type("string") }), CapabilityAdd: type("string").array(), CapabilityDrop: type("string").array(), Ulimits: type({ Name: type("string"), Soft: type("number.integer"), Hard: type("number.integer") }).partial().onUndeclaredKey("reject").array() }).partial().onUndeclaredKey("reject"), NetworkAttachmentSpec: type({ ContainerID: type("string") }).partial().onUndeclaredKey("reject"), Resources: type({ Limits: Limit, Reservations: ResourceObject }).partial().onUndeclaredKey("reject"), RestartPolicy: type({ Condition: type.enumerated("none", "on-failure", "any"), Delay: type("number.integer"), MaxAttempts: "number.integer = 0", Window: "number.integer = 0" }).partial().onUndeclaredKey("reject"), Placement: type({ Constraints: type("string").array(), Preferences: type({ Spread: type({ SpreadDescriptor: type("string") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject").array(), MaxReplicas: "number.integer = 0", Platforms: Platform.array() }).partial().onUndeclaredKey("reject"), ForceUpdate: type("number.integer"), Runtime: type("string"), Networks: NetworkAttachmentConfig.array(), LogDriver: type({ Name: type("string"), Options: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type TaskSpec = typeof TaskSpec.infer;

export const TaskState = /* @__PURE__ */ type.enumerated("new", "allocated", "pending", "assigned", "accepted", "preparing", "ready", "starting", "running", "complete", "shutdown", "failed", "rejected", "remove", "orphaned");
export type TaskState = typeof TaskState.infer;

export const Task = /* @__PURE__ */ type({ ID: type("string"), Version: ObjectVersion, CreatedAt: type("string"), UpdatedAt: type("string"), Name: type("string"), Labels: type({ "[string]": type("string") }), Spec: TaskSpec, ServiceID: type("string"), Slot: type("number.integer"), NodeID: type("string"), AssignedGenericResources: GenericResources, Status: type({ Timestamp: type("string"), State: TaskState, Message: type("string"), Err: type("string"), ContainerStatus: type({ ContainerID: type("string"), PID: type("number.integer"), ExitCode: type("number.integer") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject"), DesiredState: TaskState, JobIteration: ObjectVersion }).partial().onUndeclaredKey("reject");
export type Task = typeof Task.infer;

export const EndpointPortConfig = /* @__PURE__ */ type({ Name: type("string"), Protocol: type.enumerated("tcp", "udp", "sctp"), TargetPort: type("number.integer"), PublishedPort: type("number.integer"), PublishMode: type.enumerated("ingress", "host") }).partial().onUndeclaredKey("reject");
export type EndpointPortConfig = typeof EndpointPortConfig.infer;

export const EndpointSpec = /* @__PURE__ */ type({ Mode: type.enumerated("vip", "dnsrr"), Ports: EndpointPortConfig.array() }).partial().onUndeclaredKey("reject");
export type EndpointSpec = typeof EndpointSpec.infer;

export const ServiceSpec = /* @__PURE__ */ type({ Name: type("string"), Labels: type({ "[string]": type("string") }), TaskTemplate: TaskSpec, Mode: type({ Replicated: type({ Replicas: type("number.integer") }).partial().onUndeclaredKey("reject"), Global: type({  }).partial().onUndeclaredKey("reject"), ReplicatedJob: type({ MaxConcurrent: "number.integer = 1", TotalCompletions: type("number.integer") }).partial().onUndeclaredKey("reject"), GlobalJob: type({  }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject"), UpdateConfig: type({ Parallelism: type("number.integer"), Delay: type("number.integer"), FailureAction: type.enumerated("continue", "pause", "rollback"), Monitor: type("number.integer"), MaxFailureRatio: type("number"), Order: type.enumerated("stop-first", "start-first") }).partial().onUndeclaredKey("reject"), RollbackConfig: type({ Parallelism: type("number.integer"), Delay: type("number.integer"), FailureAction: type.enumerated("continue", "pause"), Monitor: type("number.integer"), MaxFailureRatio: type("number"), Order: type.enumerated("stop-first", "start-first") }).partial().onUndeclaredKey("reject"), Networks: NetworkAttachmentConfig.array(), EndpointSpec: EndpointSpec }).partial().onUndeclaredKey("reject");
export type ServiceSpec = typeof ServiceSpec.infer;

export const Service = /* @__PURE__ */ type({ ID: type("string"), Version: ObjectVersion, CreatedAt: type("string"), UpdatedAt: type("string"), Spec: ServiceSpec, Endpoint: type({ Spec: EndpointSpec, Ports: EndpointPortConfig.array(), VirtualIPs: type({ NetworkID: type("string"), Addr: type("string") }).partial().onUndeclaredKey("reject").array() }).partial().onUndeclaredKey("reject"), UpdateStatus: type({ State: type.enumerated("updating", "paused", "completed"), StartedAt: type("string"), CompletedAt: type("string"), Message: type("string") }).partial().onUndeclaredKey("reject"), ServiceStatus: type({ RunningTasks: type("number.integer"), DesiredTasks: type("number.integer"), CompletedTasks: type("number.integer") }).partial().onUndeclaredKey("reject"), JobStatus: type({ JobIteration: ObjectVersion, LastExecution: type("string") }).partial().onUndeclaredKey("reject") }).partial().onUndeclaredKey("reject");
export type Service = typeof Service.infer;

export const ImageDeleteResponseItem = /* @__PURE__ */ type({ Untagged: type("string"), Deleted: type("string") }).partial().onUndeclaredKey("reject");
export type ImageDeleteResponseItem = typeof ImageDeleteResponseItem.infer;

export const ServiceUpdateResponse = /* @__PURE__ */ type({ Warnings: type("string").array() }).partial().onUndeclaredKey("reject");
export type ServiceUpdateResponse = typeof ServiceUpdateResponse.infer;

export const ContainerSummary = /* @__PURE__ */ type({ Id: type("string"), Names: type("string").array(), Image: type("string"), ImageID: type("string"), Command: type("string"), Created: type("number.integer"), Ports: Port.array(), SizeRw: type("number.integer"), SizeRootFs: type("number.integer"), Labels: type({ "[string]": type("string") }), State: type("string"), Status: type("string"), HostConfig: type({ NetworkMode: type("string") }).partial().onUndeclaredKey("reject"), NetworkSettings: type({ Networks: type({ "[string]": EndpointSettings }) }).partial().onUndeclaredKey("reject"), Mounts: MountPoint.array() }).partial().onUndeclaredKey("reject");
export type ContainerSummary = typeof ContainerSummary.infer;

export const Driver = /* @__PURE__ */ type({ Name: type("string"), "Options?": type({ "[string]": type("string") }) }).onUndeclaredKey("reject");
export type Driver = typeof Driver.infer;

export const SecretSpec = /* @__PURE__ */ type({ Name: type("string"), Labels: type({ "[string]": type("string") }), Data: type("string"), Driver: Driver, Templating: Driver }).partial().onUndeclaredKey("reject");
export type SecretSpec = typeof SecretSpec.infer;

export const Secret = /* @__PURE__ */ type({ ID: type("string"), Version: ObjectVersion, CreatedAt: type("string"), UpdatedAt: type("string"), Spec: SecretSpec }).partial().onUndeclaredKey("reject");
export type Secret = typeof Secret.infer;

export const ConfigSpec = /* @__PURE__ */ type({ Name: type("string"), Labels: type({ "[string]": type("string") }), Data: type("string"), Templating: Driver }).partial().onUndeclaredKey("reject");
export type ConfigSpec = typeof ConfigSpec.infer;

export const Config = /* @__PURE__ */ type({ ID: type("string"), Version: ObjectVersion, CreatedAt: type("string"), UpdatedAt: type("string"), Spec: ConfigSpec }).partial().onUndeclaredKey("reject");
export type Config = typeof Config.infer;

export const ContainerState = /* @__PURE__ */ type({ Status: type.enumerated("created", "running", "paused", "restarting", "removing", "exited", "dead"), Running: type("boolean"), Paused: type("boolean"), Restarting: type("boolean"), OOMKilled: type("boolean"), Dead: type("boolean"), Pid: type("number.integer"), ExitCode: type("number.integer"), Error: type("string"), StartedAt: type("string"), FinishedAt: type("string"), Health: Health }).partial().onUndeclaredKey("reject").or(type("null"));
export type ContainerState = typeof ContainerState.infer;

export const ContainerCreateResponse = /* @__PURE__ */ type({ Id: type("string"), Warnings: type("string").array() }).onUndeclaredKey("reject");
export type ContainerCreateResponse = typeof ContainerCreateResponse.infer;

export const ContainerWaitExitError = /* @__PURE__ */ type({ Message: type("string") }).partial().onUndeclaredKey("reject");
export type ContainerWaitExitError = typeof ContainerWaitExitError.infer;

export const ContainerWaitResponse = /* @__PURE__ */ type({ StatusCode: type("number.integer"), "Error?": ContainerWaitExitError }).onUndeclaredKey("reject");
export type ContainerWaitResponse = typeof ContainerWaitResponse.infer;

export const SystemVersion = /* @__PURE__ */ type({ Platform: type({ Name: type("string") }).onUndeclaredKey("reject"), Components: type({ Name: type("string"), Version: type("string"), "Details?": type({  }).partial().onUndeclaredKey("reject").or(type("null")) }).onUndeclaredKey("reject").array(), Version: type("string"), ApiVersion: type("string"), MinAPIVersion: type("string"), GitCommit: type("string"), GoVersion: type("string"), Os: type("string"), Arch: type("string"), KernelVersion: type("string"), Experimental: type("boolean"), BuildTime: type("string") }).partial().onUndeclaredKey("reject");
export type SystemVersion = typeof SystemVersion.infer;

export const PluginsInfo = /* @__PURE__ */ type({ Volume: type("string").array(), Network: type("string").array(), Authorization: type("string").array(), Log: type("string").array() }).partial().onUndeclaredKey("reject");
export type PluginsInfo = typeof PluginsInfo.infer;

export const IndexInfo = /* @__PURE__ */ type({ Name: type("string"), Mirrors: type("string").array(), Secure: type("boolean"), Official: type("boolean") }).partial().onUndeclaredKey("reject").or(type("null"));
export type IndexInfo = typeof IndexInfo.infer;

export const RegistryServiceConfig = /* @__PURE__ */ type({ AllowNondistributableArtifactsCIDRs: type("string").array(), AllowNondistributableArtifactsHostnames: type("string").array(), InsecureRegistryCIDRs: type("string").array(), IndexConfigs: type({ "[string]": IndexInfo }), Mirrors: type("string").array() }).partial().onUndeclaredKey("reject").or(type("null"));
export type RegistryServiceConfig = typeof RegistryServiceConfig.infer;

export const Runtime = /* @__PURE__ */ type({ path: type("string"), runtimeArgs: type("string").array().or(type("null")) }).partial().onUndeclaredKey("reject");
export type Runtime = typeof Runtime.infer;

export const LocalNodeState = /* @__PURE__ */ type.enumerated("", "inactive", "pending", "active", "error", "locked");
export type LocalNodeState = typeof LocalNodeState.infer;

export const PeerNode = /* @__PURE__ */ type({ NodeID: type("string"), Addr: type("string") }).partial().onUndeclaredKey("reject");
export type PeerNode = typeof PeerNode.infer;

export const SwarmInfo = /* @__PURE__ */ type({ NodeID: "string = \"\"", NodeAddr: "string = \"\"", LocalNodeState: LocalNodeState, ControlAvailable: "boolean = false", Error: "string = \"\"", RemoteManagers: PeerNode.array().or(type("null")), Nodes: type("number.integer").or(type("null")), Managers: type("number.integer").or(type("null")), Cluster: ClusterInfo }).partial().onUndeclaredKey("reject");
export type SwarmInfo = typeof SwarmInfo.infer;

export const Commit = /* @__PURE__ */ type({ ID: type("string"), Expected: type("string") }).partial().onUndeclaredKey("reject");
export type Commit = typeof Commit.infer;

export const SystemInfo = /* @__PURE__ */ type({ ID: type("string"), Containers: type("number.integer"), ContainersRunning: type("number.integer"), ContainersPaused: type("number.integer"), ContainersStopped: type("number.integer"), Images: type("number.integer"), Driver: type("string"), DriverStatus: type("string").array().array(), DockerRootDir: type("string"), Plugins: PluginsInfo, MemoryLimit: type("boolean"), SwapLimit: type("boolean"), KernelMemoryTCP: type("boolean"), CpuCfsPeriod: type("boolean"), CpuCfsQuota: type("boolean"), CPUShares: type("boolean"), CPUSet: type("boolean"), PidsLimit: type("boolean"), OomKillDisable: type("boolean"), IPv4Forwarding: type("boolean"), BridgeNfIptables: type("boolean"), BridgeNfIp6tables: type("boolean"), Debug: type("boolean"), NFd: type("number.integer"), NGoroutines: type("number.integer"), SystemTime: type("string"), LoggingDriver: type("string"), CgroupDriver: type.enumerated("cgroupfs", "systemd", "none"), CgroupVersion: type.enumerated("1", "2"), NEventsListener: type("number.integer"), KernelVersion: type("string"), OperatingSystem: type("string"), OSVersion: type("string"), OSType: type("string"), Architecture: type("string"), NCPU: type("number.integer"), MemTotal: type("number.integer"), IndexServerAddress: "string = \"https://index.docker.io/v1/\"", RegistryConfig: RegistryServiceConfig, GenericResources: GenericResources, HttpProxy: type("string"), HttpsProxy: type("string"), NoProxy: type("string"), Name: type("string"), Labels: type("string").array(), ExperimentalBuild: type("boolean"), ServerVersion: type("string"), Runtimes: type({ "[string]": Runtime }), DefaultRuntime: "string = \"runc\"", Swarm: SwarmInfo, LiveRestoreEnabled: "boolean = false", Isolation: type.enumerated("default", "hyperv", "process"), InitBinary: type("string"), ContainerdCommit: Commit, RuncCommit: Commit, InitCommit: Commit, SecurityOptions: type("string").array(), ProductLicense: type("string"), DefaultAddressPools: type({ Base: type("string"), Size: type("number.integer") }).partial().onUndeclaredKey("reject").array(), Warnings: type("string").array() }).partial().onUndeclaredKey("reject");
export type SystemInfo = typeof SystemInfo.infer;

export const EventActor = /* @__PURE__ */ type({ ID: type("string"), Attributes: type({ "[string]": type("string") }) }).partial().onUndeclaredKey("reject");
export type EventActor = typeof EventActor.infer;

export const EventMessage = /* @__PURE__ */ type({ Type: type.enumerated("builder", "config", "container", "daemon", "image", "network", "node", "plugin", "secret", "service", "volume"), Action: type("string"), Actor: EventActor, scope: type.enumerated("local", "swarm"), time: type("number.integer"), timeNano: type("number.integer") }).partial().onUndeclaredKey("reject");
export type EventMessage = typeof EventMessage.infer;

export const OCIDescriptor = /* @__PURE__ */ type({ mediaType: type("string"), digest: type("string"), size: type("number.integer") }).partial().onUndeclaredKey("reject");
export type OCIDescriptor = typeof OCIDescriptor.infer;

export const OCIPlatform = /* @__PURE__ */ type({ architecture: type("string"), os: type("string"), "os.version": type("string"), "os.features": type("string").array(), variant: type("string") }).partial().onUndeclaredKey("reject");
export type OCIPlatform = typeof OCIPlatform.infer;

export const DistributionInspect = /* @__PURE__ */ type({ Descriptor: OCIDescriptor, Platforms: OCIPlatform.array() }).onUndeclaredKey("reject");
export type DistributionInspect = typeof DistributionInspect.infer;
// </Schemas>

// <Endpoints>
export type get_ContainerList = typeof get_ContainerList;
export const get_ContainerList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ all: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), limit: type("string.integer.parse"), size: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ ContainerSummary.array(), 400: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerCreate = typeof post_ContainerCreate;
export const post_ContainerCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ name: type("string").narrow((s) => typeof s === "string" && new RegExp("^/?[a-zA-Z0-9][a-zA-Z0-9_.-]+$").test(s)), platform: type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ ContainerConfig.onUndeclaredKey("ignore").and(type({ HostConfig: HostConfig, NetworkingConfig: NetworkingConfig }).partial().onUndeclaredKey("reject").onUndeclaredKey("ignore")).onUndeclaredKey("reject") },
  responses: { 201: /* @__PURE__ */ ContainerCreateResponse, 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ContainerInspect = typeof get_ContainerInspect;
export const get_ContainerInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ size: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ Id: type("string"), Created: type("string"), Path: type("string"), Args: type("string").array(), State: ContainerState, Image: type("string"), ResolvConfPath: type("string"), HostnamePath: type("string"), HostsPath: type("string"), LogPath: type("string"), Name: type("string"), RestartCount: type("number.integer"), Driver: type("string"), Platform: type("string"), MountLabel: type("string"), ProcessLabel: type("string"), AppArmorProfile: type("string"), ExecIDs: type("string").array().or(type("null")), HostConfig: HostConfig, GraphDriver: GraphDriverData, SizeRw: type("number.integer"), SizeRootFs: type("number.integer"), Mounts: MountPoint.array(), Config: ContainerConfig, NetworkSettings: NetworkSettings }).partial().onUndeclaredKey("reject"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ContainerTop = typeof get_ContainerTop;
export const get_ContainerTop = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/top'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ ps_args: "string = \"-ef\"" }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ Titles: type("string").array(), Processes: type("string").array().array() }).partial().onUndeclaredKey("reject"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ContainerLogs = typeof get_ContainerLogs;
export const get_ContainerLogs = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/logs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ follow: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdout: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stderr: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), since: type("string.integer.parse"), until: type("string.integer.parse"), timestamps: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), tail: "string = \"all\"" }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

export type get_ContainerChanges = typeof get_ContainerChanges;
export const get_ContainerChanges = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/changes'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ FilesystemChange.array(), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ContainerExport = typeof get_ContainerExport;
export const get_ContainerExport = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/export'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse.or(type("unknown")), 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ContainerStats = typeof get_ContainerStats;
export const get_ContainerStats = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/stats'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ stream: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), "one-shot": type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ "[string]": type("unknown") }), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerResize = typeof post_ContainerResize;
export const post_ContainerResize = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/resize'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ h: type("string.integer.parse"), w: type("string.integer.parse") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse.or(type("unknown")), 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerStart = typeof post_ContainerStart;
export const post_ContainerStart = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/start'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ detachKeys: type("string") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 304: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerStop = typeof post_ContainerStop;
export const post_ContainerStop = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/stop'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ signal: type("string"), t: type("string.integer.parse") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 304: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerRestart = typeof post_ContainerRestart;
export const post_ContainerRestart = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/restart'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ signal: type("string"), t: type("string.integer.parse") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerKill = typeof post_ContainerKill;
export const post_ContainerKill = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/kill'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ signal: "string = \"SIGKILL\"" }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerUpdate = typeof post_ContainerUpdate;
export const post_ContainerUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ Resources.onUndeclaredKey("ignore").and(type({ RestartPolicy: RestartPolicy }).partial().onUndeclaredKey("reject").onUndeclaredKey("ignore")).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ Warnings: type("string").array() }).partial().onUndeclaredKey("reject"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerRename = typeof post_ContainerRename;
export const post_ContainerRename = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/rename'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerPause = typeof post_ContainerPause;
export const post_ContainerPause = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/pause'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerUnpause = typeof post_ContainerUnpause;
export const post_ContainerUnpause = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/unpause'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerAttach = typeof post_ContainerAttach;
export const post_ContainerAttach = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/attach'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ detachKeys: type("string"), logs: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stream: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdin: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdout: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stderr: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 101: /* @__PURE__ */ type("unknown"), 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

export type get_ContainerAttachWebsocket = typeof get_ContainerAttachWebsocket;
export const get_ContainerAttachWebsocket = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/attach/ws'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ detachKeys: type("string"), logs: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stream: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdin: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdout: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stderr: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 101: /* @__PURE__ */ type("unknown"), 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerWait = typeof post_ContainerWait;
export const post_ContainerWait = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/wait'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ condition: type.enumerated("not-running", "next-exit", "removed") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ ContainerWaitResponse, 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type delete_ContainerDelete = typeof delete_ContainerDelete;
export const delete_ContainerDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/containers/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ v: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), force: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), link: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ContainerArchive = typeof get_ContainerArchive;
export const get_ContainerArchive = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/containers/{id}/archive'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ path: type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

export type put_PutContainerArchive = typeof put_PutContainerArchive;
export const put_PutContainerArchive = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/containers/{id}/archive'"),
  requestFormat: /* @__PURE__ */ type("'binary'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ path: type("string"), "noOverwriteDirNonDir?": type("string"), "copyUIDGID?": type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type.instanceOf(Blob) },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 403: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type head_ContainerArchiveInfo = typeof head_ContainerArchiveInfo;
export const head_ContainerArchiveInfo = {
  method: /* @__PURE__ */ type("'HEAD'"),
  path: /* @__PURE__ */ type("'/containers/{id}/archive'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ path: type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
  responseHeaders: { 200: /* @__PURE__ */ type({ "X-Docker-Container-Path-Stat": type("string") }).onUndeclaredKey("reject") },
};

export type post_ContainerPrune = typeof post_ContainerPrune;
export const post_ContainerPrune = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/prune'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ ContainersDeleted: type("string").array(), SpaceReclaimed: type("number.integer") }).partial().onUndeclaredKey("reject"), 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ImageList = typeof get_ImageList;
export const get_ImageList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ all: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), filters: type("string"), "shared-size": type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), digests: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ ImageSummary.array(), 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ImageBuild = typeof post_ImageBuild;
export const post_ImageBuild = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/build'"),
  requestFormat: /* @__PURE__ */ type("'binary'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ dockerfile: "string = \"Dockerfile\"", t: type("string"), extrahosts: type("string"), remote: type("string"), q: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), nocache: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), cachefrom: type("string"), pull: type("string"), rm: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), forcerm: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), memory: type("string.integer.parse"), memswap: type("string.integer.parse"), cpushares: type("string.integer.parse"), cpusetcpus: type("string"), cpuperiod: type("string.integer.parse"), cpuquota: type("string.integer.parse"), buildargs: type("string"), shmsize: type("string.integer.parse"), squash: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), labels: type("string"), networkmode: type("string"), platform: type("string"), target: type("string"), outputs: type("string") }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "Content-type": type("'application/x-tar'"), "X-Registry-Config": type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ type.instanceOf(Blob) },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_BuildPrune = typeof post_BuildPrune;
export const post_BuildPrune = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/build/prune'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ "keep-storage": type("string.integer.parse"), all: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ CachesDeleted: type("string").array(), SpaceReclaimed: type("number.integer") }).partial().onUndeclaredKey("reject"), 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ImageCreate = typeof post_ImageCreate;
export const post_ImageCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/images/create'"),
  requestFormat: /* @__PURE__ */ type("'text'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ fromImage: type("string"), fromSrc: type("string"), repo: type("string"), tag: type("string"), message: type("string"), changes: type("string").array(), platform: type("string") }).partial().onUndeclaredKey("reject").optional(), header: /* @__PURE__ */ type({ "X-Registry-Auth": type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ type("string") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ImageInspect = typeof get_ImageInspect;
export const get_ImageInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/{name}/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ ImageInspect, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ImageHistory = typeof get_ImageHistory;
export const get_ImageHistory = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/{name}/history'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ Id: type("string"), Created: type("number.integer"), CreatedBy: type("string"), Tags: type("string").array(), Size: type("number.integer"), Comment: type("string") }).onUndeclaredKey("reject").array(), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ImagePush = typeof post_ImagePush;
export const post_ImagePush = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/images/{name}/push'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ tag: type("string") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Registry-Auth": type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ImageTag = typeof post_ImageTag;
export const post_ImageTag = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/images/{name}/tag'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ repo: type("string"), tag: type("string") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 201: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type delete_ImageDelete = typeof delete_ImageDelete;
export const delete_ImageDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/images/{name}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), noprune: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ ImageDeleteResponseItem.array(), 404: /* @__PURE__ */ ErrorResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ImageSearch = typeof get_ImageSearch;
export const get_ImageSearch = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/search'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ term: type("string"), "limit?": type("string.integer.parse"), "filters?": type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ description: type("string"), is_official: type("boolean"), is_automated: type("boolean"), name: type("string"), star_count: type("number.integer") }).partial().onUndeclaredKey("reject").array(), 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ImagePrune = typeof post_ImagePrune;
export const post_ImagePrune = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/images/prune'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ ImagesDeleted: ImageDeleteResponseItem.array(), SpaceReclaimed: type("number.integer") }).partial().onUndeclaredKey("reject"), 500: /* @__PURE__ */ ErrorResponse },
};

export type post_SystemAuth = typeof post_SystemAuth;
export const post_SystemAuth = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/auth'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ AuthConfig },
  responses: { 200: /* @__PURE__ */ type({ Status: type("string"), "IdentityToken?": type("string") }).onUndeclaredKey("reject"), 204: /* @__PURE__ */ type("unknown"), 401: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_SystemInfo = typeof get_SystemInfo;
export const get_SystemInfo = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/info'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: /* @__PURE__ */ SystemInfo, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_SystemVersion = typeof get_SystemVersion;
export const get_SystemVersion = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/version'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: /* @__PURE__ */ SystemVersion, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_SystemPing = typeof get_SystemPing;
export const get_SystemPing = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/_ping'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: /* @__PURE__ */ type("string"), 500: /* @__PURE__ */ ErrorResponse },
  responseHeaders: { 200: /* @__PURE__ */ type({ Swarm: type.enumerated("inactive", "pending", "error", "locked", "active/worker", "active/manager"), "Docker-Experimental": type("boolean"), "Cache-Control": "string = \"no-cache, no-store, must-revalidate\"", Pragma: "string = \"no-cache\"", "API-Version": type("string"), "Builder-Version": "string = \"2\"" }).onUndeclaredKey("reject"), 500: /* @__PURE__ */ type({ "Cache-Control": "string = \"no-cache, no-store, must-revalidate\"", Pragma: "string = \"no-cache\"" }).onUndeclaredKey("reject") },
};

export type head_SystemPingHead = typeof head_SystemPingHead;
export const head_SystemPingHead = {
  method: /* @__PURE__ */ type("'HEAD'"),
  path: /* @__PURE__ */ type("'/_ping'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: /* @__PURE__ */ type("string"), 500: /* @__PURE__ */ ErrorResponse },
  responseHeaders: { 200: /* @__PURE__ */ type({ Swarm: type.enumerated("inactive", "pending", "error", "locked", "active/worker", "active/manager"), "Docker-Experimental": type("boolean"), "Cache-Control": "string = \"no-cache, no-store, must-revalidate\"", Pragma: "string = \"no-cache\"", "API-Version": type("string"), "Builder-Version": type("string") }).onUndeclaredKey("reject") },
};

export type post_ImageCommit = typeof post_ImageCommit;
export const post_ImageCommit = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/commit'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ container: type("string"), repo: type("string"), tag: type("string"), comment: type("string"), author: type("string"), pause: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), changes: type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ ContainerConfig },
  responses: { 201: /* @__PURE__ */ IdResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_SystemEvents = typeof get_SystemEvents;
export const get_SystemEvents = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/events'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ since: type("string"), until: type("string"), filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ EventMessage, 400: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_SystemDataUsage = typeof get_SystemDataUsage;
export const get_SystemDataUsage = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/system/df'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ type: type.enumerated("container", "image", "volume", "build-cache").array() }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ LayersSize: type("number.integer"), Images: ImageSummary.array(), Containers: ContainerSummary.array(), Volumes: Volume.array(), BuildCache: BuildCache.array() }).partial().onUndeclaredKey("reject"), 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ImageGet = typeof get_ImageGet;
export const get_ImageGet = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/{name}/get'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

export type get_ImageGetAll = typeof get_ImageGetAll;
export const get_ImageGetAll = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/images/get'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ names: type("string").array() }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown") },
};

export type post_ImageLoad = typeof post_ImageLoad;
export const post_ImageLoad = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/images/load'"),
  requestFormat: /* @__PURE__ */ type("'text'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ quiet: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ContainerExec = typeof post_ContainerExec;
export const post_ContainerExec = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/containers/{id}/exec'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type({ AttachStdin: type("boolean"), AttachStdout: type("boolean"), AttachStderr: type("boolean"), ConsoleSize: type("number.integer >= 0").array().or(type("null")), DetachKeys: type("string"), Tty: type("boolean"), Env: type("string").array(), Cmd: type("string").array(), Privileged: "boolean = false", User: type("string"), WorkingDir: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 201: /* @__PURE__ */ IdResponse, 404: /* @__PURE__ */ ErrorResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_ExecStart = typeof post_ExecStart;
export const post_ExecStart = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/exec/{id}/start'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type({ Detach: type("boolean"), Tty: type("boolean"), ConsoleSize: type("number.integer >= 0").array().or(type("null")) }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 409: /* @__PURE__ */ type("unknown") },
};

export type post_ExecResize = typeof post_ExecResize;
export const post_ExecResize = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/exec/{id}/resize'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ h: type("string.integer.parse"), w: type("string.integer.parse") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_ExecInspect = typeof get_ExecInspect;
export const get_ExecInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/exec/{id}/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type({ CanRemove: type("boolean"), DetachKeys: type("string"), ID: type("string"), Running: type("boolean"), ExitCode: type("number.integer"), ProcessConfig: ProcessConfig, OpenStdin: type("boolean"), OpenStderr: type("boolean"), OpenStdout: type("boolean"), ContainerID: type("string"), Pid: type("number.integer") }).partial().onUndeclaredKey("reject"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_VolumeList = typeof get_VolumeList;
export const get_VolumeList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/volumes'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ VolumeListResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_VolumeCreate = typeof post_VolumeCreate;
export const post_VolumeCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/volumes/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ VolumeCreateOptions },
  responses: { 201: /* @__PURE__ */ Volume, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_VolumeInspect = typeof get_VolumeInspect;
export const get_VolumeInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/volumes/{name}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ Volume, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type put_VolumeUpdate = typeof put_VolumeUpdate;
export const put_VolumeUpdate = {
  method: /* @__PURE__ */ type("'PUT'"),
  path: /* @__PURE__ */ type("'/volumes/{name}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: type("string.integer.parse") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type({ Spec: ClusterVolumeSpec }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type delete_VolumeDelete = typeof delete_VolumeDelete;
export const delete_VolumeDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/volumes/{name}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_VolumePrune = typeof post_VolumePrune;
export const post_VolumePrune = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/volumes/prune'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ VolumesDeleted: type("string").array(), SpaceReclaimed: type("number.integer") }).partial().onUndeclaredKey("reject"), 500: /* @__PURE__ */ ErrorResponse },
};

export type get_NetworkList = typeof get_NetworkList;
export const get_NetworkList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/networks'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Network.array(), 500: /* @__PURE__ */ ErrorResponse },
};

export type get_NetworkInspect = typeof get_NetworkInspect;
export const get_NetworkInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/networks/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ verbose: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), scope: type("string") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ Network, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type delete_NetworkDelete = typeof delete_NetworkDelete;
export const delete_NetworkDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/networks/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 403: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_NetworkCreate = typeof post_NetworkCreate;
export const post_NetworkCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/networks/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ type({ Name: type("string"), "CheckDuplicate?": type("boolean"), Driver: "string = \"bridge\"", "Internal?": type("boolean"), "Attachable?": type("boolean"), "Ingress?": type("boolean"), "IPAM?": IPAM, "EnableIPv6?": type("boolean"), "Options?": type({ "[string]": type("string") }), "Labels?": type({ "[string]": type("string") }) }).onUndeclaredKey("reject") },
  responses: { 201: /* @__PURE__ */ type({ Id: type("string"), Warning: type("string") }).partial().onUndeclaredKey("reject"), 403: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_NetworkConnect = typeof post_NetworkConnect;
export const post_NetworkConnect = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/networks/{id}/connect'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type({ Container: type("string"), EndpointConfig: EndpointSettings }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 403: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_NetworkDisconnect = typeof post_NetworkDisconnect;
export const post_NetworkDisconnect = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/networks/{id}/disconnect'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type({ Container: type("string"), Force: type("boolean") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 403: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_NetworkPrune = typeof post_NetworkPrune;
export const post_NetworkPrune = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/networks/prune'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type({ NetworksDeleted: type("string").array() }).partial().onUndeclaredKey("reject"), 500: /* @__PURE__ */ ErrorResponse },
};

export type get_PluginList = typeof get_PluginList;
export const get_PluginList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/plugins'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Plugin.array(), 500: /* @__PURE__ */ ErrorResponse },
};

export type get_GetPluginPrivileges = typeof get_GetPluginPrivileges;
export const get_GetPluginPrivileges = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/plugins/privileges'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ remote: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ PluginPrivilege.array(), 500: /* @__PURE__ */ ErrorResponse },
};

export type post_PluginPull = typeof post_PluginPull;
export const post_PluginPull = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/pull'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ remote: type("string"), "name?": type("string") }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Registry-Auth": type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ PluginPrivilege.array() },
  responses: { 204: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ ErrorResponse },
};

export type get_PluginInspect = typeof get_PluginInspect;
export const get_PluginInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ Plugin, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type delete_PluginDelete = typeof delete_PluginDelete;
export const delete_PluginDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/plugins/{name}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ Plugin, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_PluginEnable = typeof post_PluginEnable;
export const post_PluginEnable = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/enable'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ timeout: type("string.integer.parse") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_PluginDisable = typeof post_PluginDisable;
export const post_PluginDisable = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/disable'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_PluginUpgrade = typeof post_PluginUpgrade;
export const post_PluginUpgrade = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/upgrade'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ remote: type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Registry-Auth": type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ PluginPrivilege.array() },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_PluginCreate = typeof post_PluginCreate;
export const post_PluginCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/create'"),
  requestFormat: /* @__PURE__ */ type("'text'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ ErrorResponse },
};

export type post_PluginPush = typeof post_PluginPush;
export const post_PluginPush = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/push'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type post_PluginSet = typeof post_PluginSet;
export const post_PluginSet = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/plugins/{name}/set'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ type("string").array() },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
};

export type get_NodeList = typeof get_NodeList;
export const get_NodeList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/nodes'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Node.array(), 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_NodeInspect = typeof get_NodeInspect;
export const get_NodeInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/nodes/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ Node, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type delete_NodeDelete = typeof delete_NodeDelete;
export const delete_NodeDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/nodes/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_NodeUpdate = typeof post_NodeUpdate;
export const post_NodeUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/nodes/{id}/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: type("string.integer.parse") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ NodeSpec },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_SwarmInspect = typeof get_SwarmInspect;
export const get_SwarmInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/swarm'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: /* @__PURE__ */ Swarm, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_SwarmInit = typeof post_SwarmInit;
export const post_SwarmInit = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/swarm/init'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ type({ ListenAddr: type("string"), AdvertiseAddr: type("string"), DataPathAddr: type("string"), DataPathPort: type("number.integer"), DefaultAddrPool: type("string").array(), ForceNewCluster: type("boolean"), SubnetSize: type("number.integer"), Spec: SwarmSpec }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("string"), 400: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_SwarmJoin = typeof post_SwarmJoin;
export const post_SwarmJoin = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/swarm/join'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ type({ ListenAddr: type("string"), AdvertiseAddr: type("string"), DataPathAddr: type("string"), RemoteAddrs: type("string").array(), JoinToken: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_SwarmLeave = typeof post_SwarmLeave;
export const post_SwarmLeave = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/swarm/leave'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ force: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_SwarmUpdate = typeof post_SwarmUpdate;
export const post_SwarmUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/swarm/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: type("string.integer.parse"), rotateWorkerToken: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), rotateManagerToken: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), rotateManagerUnlockKey: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ SwarmSpec },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_SwarmUnlockkey = typeof get_SwarmUnlockkey;
export const get_SwarmUnlockkey = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/swarm/unlockkey'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: /* @__PURE__ */ type("never"),
  responses: { 200: /* @__PURE__ */ type({ UnlockKey: type("string") }).partial().onUndeclaredKey("reject"), 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_SwarmUnlock = typeof post_SwarmUnlock;
export const post_SwarmUnlock = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/swarm/unlock'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ type({ UnlockKey: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_ServiceList = typeof get_ServiceList;
export const get_ServiceList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/services'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string"), status: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Service.array(), 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_ServiceCreate = typeof post_ServiceCreate;
export const post_ServiceCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/services/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { header: /* @__PURE__ */ type({ "X-Registry-Auth": type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ ServiceSpec.onUndeclaredKey("ignore").and(type({ "[string]": type("unknown") })) },
  responses: { 201: /* @__PURE__ */ type({ ID: type("string"), Warning: type("string") }).partial().onUndeclaredKey("reject"), 400: /* @__PURE__ */ ErrorResponse, 403: /* @__PURE__ */ ErrorResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_ServiceInspect = typeof get_ServiceInspect;
export const get_ServiceInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/services/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ insertDefaults: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1") }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ Service, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type delete_ServiceDelete = typeof delete_ServiceDelete;
export const delete_ServiceDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/services/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_ServiceUpdate = typeof post_ServiceUpdate;
export const post_ServiceUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/services/{id}/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: type("string.integer.parse"), registryAuthFrom: type.enumerated("spec", "previous-spec"), "rollback?": type("string") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject"), header: /* @__PURE__ */ type({ "X-Registry-Auth": type("string") }).partial().onUndeclaredKey("reject").optional(), body: /* @__PURE__ */ ServiceSpec.onUndeclaredKey("ignore").and(type({ "[string]": type("unknown") })) },
  responses: { 200: /* @__PURE__ */ ServiceUpdateResponse, 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_ServiceLogs = typeof get_ServiceLogs;
export const get_ServiceLogs = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/services/{id}/logs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ details: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), follow: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdout: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stderr: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), since: type("string.integer.parse"), timestamps: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), tail: "string = \"all\"" }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown"), 503: /* @__PURE__ */ type("unknown") },
};

export type get_TaskList = typeof get_TaskList;
export const get_TaskList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/tasks'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Task.array(), 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_TaskInspect = typeof get_TaskInspect;
export const get_TaskInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/tasks/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ Task, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_TaskLogs = typeof get_TaskLogs;
export const get_TaskLogs = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/tasks/{id}/logs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ details: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), follow: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stdout: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), stderr: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), since: type("string.integer.parse"), timestamps: type("boolean | string | number").pipe((x) => x === true || x === "true" || x === 1 || x === "1"), tail: "string = \"all\"" }).partial().onUndeclaredKey("reject").optional(), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ type("unknown"), 500: /* @__PURE__ */ type("unknown"), 503: /* @__PURE__ */ type("unknown") },
};

export type get_SecretList = typeof get_SecretList;
export const get_SecretList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/secrets'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Secret.array(), 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_SecretCreate = typeof post_SecretCreate;
export const post_SecretCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/secrets/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ SecretSpec.onUndeclaredKey("ignore").and(type({ "[string]": type("unknown") })) },
  responses: { 201: /* @__PURE__ */ IdResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_SecretInspect = typeof get_SecretInspect;
export const get_SecretInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/secrets/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ Secret, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type delete_SecretDelete = typeof delete_SecretDelete;
export const delete_SecretDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/secrets/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_SecretUpdate = typeof post_SecretUpdate;
export const post_SecretUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/secrets/{id}/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: type("string.integer.parse") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ SecretSpec },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_ConfigList = typeof get_ConfigList;
export const get_ConfigList = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/configs'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ filters: type("string") }).partial().onUndeclaredKey("reject").optional() },
  responses: { 200: /* @__PURE__ */ Config.array(), 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_ConfigCreate = typeof post_ConfigCreate;
export const post_ConfigCreate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/configs/create'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { body: /* @__PURE__ */ ConfigSpec.onUndeclaredKey("ignore").and(type({ "[string]": type("unknown") })) },
  responses: { 201: /* @__PURE__ */ IdResponse, 409: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_ConfigInspect = typeof get_ConfigInspect;
export const get_ConfigInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/configs/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ Config, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type delete_ConfigDelete = typeof delete_ConfigDelete;
export const delete_ConfigDelete = {
  method: /* @__PURE__ */ type("'DELETE'"),
  path: /* @__PURE__ */ type("'/configs/{id}'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject") },
  responses: { 204: /* @__PURE__ */ type("unknown"), 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type post_ConfigUpdate = typeof post_ConfigUpdate;
export const post_ConfigUpdate = {
  method: /* @__PURE__ */ type("'POST'"),
  path: /* @__PURE__ */ type("'/configs/{id}/update'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { query: /* @__PURE__ */ type({ version: type("string.integer.parse") }).onUndeclaredKey("reject"), path: /* @__PURE__ */ type({ id: type("string") }).onUndeclaredKey("reject"), body: /* @__PURE__ */ ConfigSpec },
  responses: { 200: /* @__PURE__ */ type("unknown"), 400: /* @__PURE__ */ ErrorResponse, 404: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse, 503: /* @__PURE__ */ ErrorResponse },
};

export type get_DistributionInspect = typeof get_DistributionInspect;
export const get_DistributionInspect = {
  method: /* @__PURE__ */ type("'GET'"),
  path: /* @__PURE__ */ type("'/distribution/{name}/json'"),
  requestFormat: /* @__PURE__ */ type("'json'"),
  responseFormat: /* @__PURE__ */ type("'json'"),
  parameters: { path: /* @__PURE__ */ type({ name: type("string") }).onUndeclaredKey("reject") },
  responses: { 200: /* @__PURE__ */ DistributionInspect, 401: /* @__PURE__ */ ErrorResponse, 500: /* @__PURE__ */ ErrorResponse },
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

  