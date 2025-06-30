# uni直播控制台操作指南

> 本文档介绍了uni直播控制台的操作指南，帮助您快速上手和管理直播服务。

uni直播控制台提供直播推拉流设置、直播流管理、直播回放、直播统计等功能，以下是各个功能模块的介绍和操作指南。

## 直播流管理

> uni直播流管理提供直播流的创建、删除、封禁流等功能，同时支持推拉流地址生成。

### 直播流列表

1. 登录[uni直播控制台](https://unicloud.dcloud.net.cn/pages/uni-live/stream)。
2. 直播流支持按照 **最近一次推流时间** 和 **直播流名称** 查询。
   - **直播流名称**：支持直播流名称前缀查询。
3. 点击 **查询**，查询当前已创建的直播流。
4. 通过右侧操作按钮可对直播流进行管理操作。
   
![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506271734044.png)

**数据-直播记录**：可查询直播流的历史直播记录。

**数据-流数据**：查询推流的帧率和码率等信息。

**封禁**直播流：在遇到鉴权推流地址暴露、用户恶意推流等情况的时候，可以对直播进行封禁操作。

**删除**直播流：只有在直播流离线时才可删除直播流。

### 创建直播流

1. 在[直播流](https://unicloud.dcloud.net.cn/pages/uni-live/stream)页面，点击**创建直播流**按钮。
2. 在弹出的弹窗中，输入直播流名称，并点击**创建**按钮。
   
![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506271746745.png)

### 生成推拉流地址

> uni直播支持自动创建推流及拉流地址，无需提前创建直播流。
> 只要添加了推流域名和拉流域名，并且完成域名解析、鉴权（可选）等操作。
> 即可快速生成推流地址和拉流地址。

1. 登录[uni直播控制台](https://unicloud.dcloud.net.cn/pages/uni-live/stream)。
2. 点击左侧菜单**地址生成器**
3. 输入**直播流名称**和**鉴权时长**后，点击**生成**按钮。

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506271810049.png)

4. 生成的推流地址和拉流地址将在下方展示。

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506271817020.png)

## 直播设置

### 服务空间授权

> 在云函数中使用uni直播扩展库时，首先需要授权服务空间允许访问uni直播服务，否则无法使用uni直播扩展库

1. 登录[uni直播控制台](https://unicloud.dcloud.net.cn/pages/uni-live/stream)。
2. 点击左侧菜单**直播设置**。
3. 点击顶部**空间授权**选项卡。
   
![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506271822811.png)

4. 点击**添加服务空间**按钮，打开添加服务空间弹窗。
5. 选择要授权访问的服务空间，点击服务空间的选择按钮。
6. 点击选择后该服务空间即可访问uni直播服务。

### 推拉流域名绑定

> 在使用uni直播服务前，必须先添加至少一个推流域名和一个拉流域名，并配置域名解析。
> 一个域名只能设置为一种类型，不能同时作为推流域名和拉流域名。

#### 添加推流域名

1. 登录[uni直播控制台](https://unicloud.dcloud.net.cn/pages/uni-live/stream)。
2. 点击左侧菜单**直播设置**。
3. 点击顶部**域名管理**选项卡。
4. 点击**绑定推流域名**卡片后的**绑定域名**按钮，打开绑定推流域名弹窗。
   - **推流域名**：推流域名用于推送直播流。加速域名不允许重复添加，不支持泛域名。
   - **推流协议**：支持 RTMP、SRT、WHIP协议。
   ![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506271829285.png)

   ![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506271830417.png)
5. 点击**确定绑定**按钮，绑定域名，绑定成功后会在列表中看到推流域名的CNAME，在域名服务商处添加CNAME解析。
   
#### 推流域名配置

##### 时间戳防盗链

> 开启时间戳防盗链可以对推流地址进行请求鉴权，减少恶意推流，保护用户资产。
>
> 建议开启此功能！

1. 点击推流域名操作按钮**配置**，跳转至配置页面

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272008766.png)

2. 点击顶部**防盗链设置**选项卡，开启时间戳防盗链

   - **主密钥**：防盗链主密钥
   - **副密钥**：防盗链副密钥
   - **过期时间**：鉴权连接过期时间

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272009129.png)

##### SSL证书管理

> 设置推流域名SSL证书

1. 首次设置请先在**证书管理**中上传域名的SSL证书

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272014354.png)

2. 选择**证书上传**，填写证书ID、证书内容和证书私钥，点击保存即可。
   
![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272015893.png)

3. 添加完成证书后选择已上传的SSL证书ID，保存即可。

### 安全设置

> Referer 防盗链设置

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272018082.png)

### 回调设置

> 开启后，推流开始、结束时发送通知请求到指定的 URL 地址
>
> 如需录制截图、需要提前开启回调设置

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272020919.png)

### 直播录制

#### 直播存储

开通uni直播服务时，直播存储功能默认开启，同时会创建直播专用的存储空间。

直播存储中会保存直播TS切片，截图文件及回放.m3u8或者.mp4文件。

直播TS切片文件不会一直保存，保存时间由**存储过期天数**控制，过期文件会自动清理。

修改过期时间仅对新生成的直播内容生效。

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272022867.png)

#### 截图设置

直播截图功能默认不开启，开启后在直播过程中会按照设置的截图间隔生成截图文件。

截图文件仅支持 JPG 和 PNG 格式图片。

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272028141.png)

#### 自动录制功能

> 自动录制默认不开启，开启后会在直播推流结束后按照配置生成回放文件

录制格式仅支持 m3u8 和 mp4 格式视频。

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272029912.png)

**文件名模板**魔法变量说明：
- **$(bucket)**: uni直播空间ID
- **$(streamKey)**: 直播流名称
- **$(start)**: 推流开始时间；毫秒级别时间戳
- **$(end)**: 推流结束时间；毫秒级别时间戳
- **$(startString)**: 推流开始时间；格式20060102150405
- **$(endString)**: 推流结束时间；格式20060102150405
- **$(format)**: 录制格式

## 直播回放

> 开启自动录制后才会生成回放文件。
>
> 播放回放时，需要提前在**直播设置**-**录制设置**中，绑定回放域名。

直播录制文件会保存在直播存储中，在uni直播控制台左侧菜单点击**直播存储**。

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272037253.png)

**文件夹说明**：

- 24位id的文件夹：录制生成回放的文件夹
  - [直播流名称]
    - [自动录制设置的文件名称]
- fragments：直播TS切片目录

## 直播统计

### 用量统计

> 用量统计服务提供了推流域名和拉流域名消耗的流量查询及峰值带宽查询。
>
> 数据延迟时间为：5分钟左右

用量统计支持按照**域名**和**直播流名称**以及**时间范围**查询。

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272044456.png)

### 直播记录

查询一段时间内的推流记录

直播记录支持按照**域名**和**直播流名称**以及**时间范围**查询。

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272049338.png)

### 直播流数据

查询某个直播流在推流过程中的数据，支持查询播放带宽、播放次数、推流码率及音视频帧率。

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272052635.png)

### 推流质量

查询某个域名或者直播流的推流质量

![](https://web-ext-storage.dcloud.net.cn/unicloud/docs/202506272054485.png)