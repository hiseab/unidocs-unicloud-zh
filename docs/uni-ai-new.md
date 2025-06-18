### utoken@concept-utoken

鉴于不同厂商及大模型对token的计算方式和定价存在差异，为统一标准、简化计费流程并支持后续接入更多主流厂商与模型，DCloud推出了utoken概念。其本质是一个计量单位，用于统一换算各厂商大模型的token消耗量。通过uni-ai计费网关调用的所有模型，其产生的token数将按特定比例转换为utoken数进行计费。[计费网关支持的模型及计费标准](https://doc.dcloud.net.cn/uniCloud/uni-ai-buy.html#bill)。



## 计费网关支持的模型及计费标准 @Bill

### 七牛云

|模型									|用量			|消耗			|折合价格	|
|--										|--				|--				|--			|
|deepseek-r1 #{rowspan=2}				|1K tokens输入	|0.267K utokens	|0.004元	|
|1K tokens输出							|1.067K utokens	|0.016元		|
|deepseek-v3 #{rowspan=2}				|1K tokens输入	|0.134K utokens	|0.002元	|
|1K tokens输出							|0.534K utokens	|0.008元		|
|deepseek-r1-32b #{rowspan=2}			|1K tokens输入	|0.1K utokens	|0.0015元	|
|1K tokens输出							|0.4K utokens	|0.006元		|
|deepseek-r1-distill-32b #{rowspan=2}	|1K tokens输入	|0.1K utokens	|0.0015元	|
|1K tokens输出							|0.4K utokens	|0.006元		|
|qwen-max-2025-01-25 #{rowspan=2}		|1K tokens输入	|0.16K utokens	|0.0024元	|
|1K tokens输出							|0.64K utokens	|0.0096元		|
|qwen2.5-72b-instruct #{rowspan=2}		|1K tokens输入	|0.267K utokens	|0.004元	|
|1K tokens输出							|0.8K utokens	|0.012元		|
|qwen2-72b-instruct #{rowspan=2}		|1K tokens输入	|0.267K utokens	|0.004元	|
|1K tokens输出							|0.8K utokens	|0.012元		|
|qwen2-vl-72b-instruct #{rowspan=2}		|1K tokens输入	|1.067K utokens	|0.016元	|
|1K tokens输出							|3.2K utokens	|0.048元		|
|qwq-plus #{rowspan=2}					|1K tokens输入	|0.134K utokens	|0.002元	|
|1K tokens输出							|0.4K utokens	|0.006元		|
|qwq-32b #{rowspan=2}					|1K tokens输入	|0.134K utokens	|0.002元	|
|1K tokens输出							|0.4K utokens	|0.006元		|
|qwen2.5-vl-7b-instruct #{rowspan=2}	|1K tokens输入	|0.134K utokens	|0.002元	|
|1K tokens输出							|0.334K utokens	|0.005元		|
|qwen-vl-max-2025-01-25 #{rowspan=2}	|1K tokens输入	|0.2K utokens	|0.003元	|
|1K tokens输出							|0.6K utokens	|0.009元		|
|doubao-1.5-pro-32k #{rowspan=2}		|1K tokens输入	|0.054K utokens	|0.0008元	|
|1K tokens输出							|0.134K utokens	|0.002元		|


### MiniMax

|模型								|用量			|消耗			|折合价格	|
|--									|--				|--				|--			|
|abab6.5s-chat #{rowspan=2}			|1K tokens输入	|0.067K utokens	|0.001元	|
|1K tokens输出						|0.067K utokens	|0.001元		|
|abab5-chat（`已下线`） #{rowspan=2}|1K tokens输入	|1K utokens		|0.015元	|
|1K tokens输出						|1K utokens		|0.015元		|
|abab4-chat（`已下线`） #{rowspan=2}|1K tokens输入	|1K utokens		|0.015元	|
|1K tokens输出						|1K utokens		|0.015元		|


### Azure

|模型						|用量			|消耗		|折合价格	|
|--							|--				|--			|--			|
|gpt-3.5-turbo #{rowspan=2}	|1K tokens输入	|0.8K utokens|0.012元	|
|1K tokens输出				|1.067K utokens	|0.016元	|