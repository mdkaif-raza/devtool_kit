"use client";

import { useEffect, useState } from "react";
import { RequestBar } from "@/components/api-builder/RequestBar";
import { RequestConfigTabs } from "@/components/api-builder/RequestConfigTabs";
import { ResponseViewer } from "@/components/api-builder/ResponseViewer";
import {
  createEmptyRow,
  formatResponseBody,
  getApiUrl,
  isBodyEnabled,
  rowsToRecord,
} from "@/lib/api-utils";
import { loadSettings } from "@/lib/settings";
import type {
  ApiRequestPayload,
  ApiResponseData,
  HttpMethod,
  KeyValueRow,
  RequestConfigTab,
} from "@/types/api-builder";

export function ApiRequestBuilder() {
  const [method, setMethod] = useState<HttpMethod>("GET");
  const [url, setUrl] = useState("");
  const [activeTab, setActiveTab] = useState<RequestConfigTab>("params");

  const [params, setParams] = useState<KeyValueRow[]>(() => [
    createEmptyRow("param-0"),
  ]);
  const [headers, setHeaders] = useState<KeyValueRow[]>(() => [
    createEmptyRow("header-0"),
  ]);
  const [body, setBody] = useState("");
  const [useJsonContentType, setUseJsonContentType] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<ApiResponseData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadSettings();
    setMethod(saved.defaultMethod);
    setUseJsonContentType(saved.defaultJsonContentType);
  }, []);

  const updateRows = (
    setter: React.Dispatch<React.SetStateAction<KeyValueRow[]>>,
    id: string,
    field: "key" | "value",
    value: string
  ) => {
    setter((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const removeRow = (
    setter: React.Dispatch<React.SetStateAction<KeyValueRow[]>>,
    id: string
  ) => {
    setter((prev) => {
      const next = prev.filter((row) => row.id !== id);
      return next.length > 0 ? next : [createEmptyRow()];
    });
  };

  const handleSend = async () => {
    const trimmedUrl = url.trim();
    if (!trimmedUrl) {
      setError("Please enter a valid API URL.");
      return;
    }

    const headersRecord = rowsToRecord(headers);
    const paramsRecord = rowsToRecord(params);
    const bodyAllowed = isBodyEnabled(method);

    let parsedBody: unknown = undefined;
    if (bodyAllowed) {
      if (useJsonContentType) {
        const hasContentType = Object.keys(headersRecord).some(
          (key) => key.toLowerCase() === "content-type"
        );
        if (!hasContentType) {
          headersRecord["Content-Type"] = "application/json";
        }
      }

      if (body.trim()) {
        if (useJsonContentType) {
          try {
            parsedBody = JSON.parse(body);
          } catch {
            setError(
              "Invalid JSON in request body. Fix the syntax or uncheck JSON Content-Type."
            );
            setActiveTab("body");
            return;
          }
        } else {
          parsedBody = body;
        }
      }
    }

    const payload: ApiRequestPayload = {
      method,
      url: trimmedUrl,
      headers: headersRecord,
      params: paramsRecord,
      ...(parsedBody !== undefined ? { body: parsedBody } : {}),
    };

    setIsLoading(true);
    setError(null);

    const startTime = performance.now();

    try {
      const res = await fetch(getApiUrl("/api/request"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const elapsedMs = Math.round(performance.now() - startTime);
      const contentType = res.headers.get("content-type") || "";

      let rawData: unknown;
      if (contentType.includes("application/json")) {
        rawData = await res.json();
      } else {
        rawData = await res.text();
      }

      // If the backend itself returned an error without a proxied response object
      if (!res.ok) {
        const errorObj =
          typeof rawData === "object" && rawData !== null
            ? (rawData as Record<string, unknown>)
            : null;
        const hasProxiedStatus = errorObj && typeof errorObj.status === "number";

        if (!hasProxiedStatus) {
          const message =
            (errorObj &&
              (typeof errorObj.error === "string"
                ? errorObj.error
                : typeof errorObj.message === "string"
                  ? errorObj.message
                  : null)) ||
            (typeof rawData === "string" && rawData) ||
            `Backend returned HTTP ${res.status}`;
          setError(message);
          setResponse(null);
          return;
        }
      }

      if (typeof rawData === "object" && rawData !== null) {
        const dataObj = rawData as Record<string, unknown>;
        const status =
          typeof dataObj.status === "number" ? dataObj.status : res.status;
        const statusText =
          typeof dataObj.statusText === "string" ? dataObj.statusText : undefined;
        const responseTime =
          typeof dataObj.responseTime === "number"
            ? dataObj.responseTime
            : typeof dataObj.time === "number"
              ? dataObj.time
              : typeof dataObj.duration === "number"
                ? dataObj.duration
                : elapsedMs;

        const responseBody =
          "data" in dataObj
            ? dataObj.data
            : "body" in dataObj
              ? dataObj.body
              : rawData;

        const { isJson } = formatResponseBody(responseBody);

        setResponse({
          status,
          statusText,
          responseTime,
          body: responseBody,
          isJson,
        });
      } else {
        const { isJson } = formatResponseBody(rawData);
        setResponse({
          status: res.status,
          statusText: res.statusText,
          responseTime: elapsedMs,
          body: rawData,
          isJson,
        });
      }
    } catch (err) {
      setResponse(null);
      setError(
        err instanceof Error
          ? err.message
          : "Network error while contacting /api/request."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearResponse = () => {
    setResponse(null);
    setError(null);
  };

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
          API Request Builder
        </h1>
        <p className="text-sm text-zinc-400">
          Compose HTTP requests, configure query params, headers, and JSON
          bodies, and inspect responses.
        </p>
      </div>

      {/* Top URL & Method bar */}
      <RequestBar
        method={method}
        url={url}
        isLoading={isLoading}
        onMethodChange={setMethod}
        onUrlChange={setUrl}
        onSend={handleSend}
      />

      {/* Params / Headers / Body tabs */}
      <RequestConfigTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        method={method}
        params={params}
        headers={headers}
        body={body}
        useJsonContentType={useJsonContentType}
        onAddParam={() => setParams((prev) => [...prev, createEmptyRow()])}
        onUpdateParam={(id, field, value) =>
          updateRows(setParams, id, field, value)
        }
        onRemoveParam={(id) => removeRow(setParams, id)}
        onAddHeader={() => setHeaders((prev) => [...prev, createEmptyRow()])}
        onUpdateHeader={(id, field, value) =>
          updateRows(setHeaders, id, field, value)
        }
        onRemoveHeader={(id) => removeRow(setHeaders, id)}
        onBodyChange={setBody}
        onToggleJsonContentType={setUseJsonContentType}
      />

      {/* Response Viewer */}
      <ResponseViewer
        response={response}
        isLoading={isLoading}
        error={error}
        onClear={handleClearResponse}
      />
    </div>
  );
}
