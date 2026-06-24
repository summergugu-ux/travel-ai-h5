//接口请求
import axios from "axios";
//创建axios的实列
const requsest = axios.create({
  baseURL: "http://127.0.0.1:3300/api/travel",
  timeout: 100000,
  headers: {
    "Content-Type": "application/json",
  },
});
//封装拦截器
requsest.interceptors.request.use(
  (config) => {
    //在发送请求之前做些什么
    return config;
  },
  (error) => {
    //对请求错误做些什么
    return Promise.reject(error);
  },
);
//封装响应拦截器
requsest.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export function post(url, data) {
  return requsest.post(url, data);
}

export function get(url, params) {
  return requsest.get(url, { params });
}
//流式封装
export async function fetchStream(url, data, onChunk, onComplete, onError) {
  //创建一个请求控制器
  const controller = new AbortController();
  try {
    const response = await fetch(`http://127.0.0.1:3300/api/travel/${url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      signal: controller.signal,
    });
    //获得响应体的可读取器
    const reader = response.body.getReader();
    //将二进制数据解码为字符串
    const decoder = new TextDecoder();

    //读取数据
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      //将二进制数据解码为字符串
      const chunk = decoder.decode(value, { stream: true });

      const lines = chunk.split("\n").filter((line) => line.trim());

      for (const line of lines) {
        console.log(line);

        try {
          if (line.startsWith("data")) {
            //截取前个
            const jsonStr = line.substring(5);
            //转成json对象
            if (jsonStr.startsWith("[") && jsonStr.endsWith("]")) {
              jsonStr = jsonStr.slice(1, -1);
            }

            const jsonData = JSON.parse(jsonStr);

            //判断类型、字符串解析

            if (jsonData.type === "chunk") {
              //返回出去
              onChunk(jsonData.content);
            } else if (jsonData.done) {
              //完成
              onComplete(jsonData.data);
            } else if (jsonData.error) {
              //错误
              onError(jsonData.error);
            }
          }
        } catch (error) {
          //错误
          onError("流式数据解析异常");
        }
      }
    }
    //手动关闭
    return controller.abort();
  } catch (error) {}
}
