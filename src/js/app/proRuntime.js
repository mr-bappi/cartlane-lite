import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import * as reactQuery from '@tanstack/react-query';
import * as router from 'react-router-dom';
import * as ui from '../components/UI/index.jsx';
import EntitySearchPicker from '../components/EntitySearchPicker.jsx';
import * as ruleBuilder from '../components/rules/RuleBuilder.jsx';
import { analyticsRuntime } from './analyticsRuntime.js';
import * as i18n from '../lib/i18n.js';
import * as proAccess from '../lib/proAccess.js';
import * as utils from '../lib/utils.js';
import { useDebouncedValue } from '../lib/useDebouncedValue.js';
import { useAdminPageActions } from './adminActions.jsx';
import { request, toQuery, toStructuredQuery } from '../api/index.js';

const CONTRACT_VERSION = 1;

export function registerProAdminRuntime() {
  if (typeof window === 'undefined') {
    return;
  }

  window.CartLaneAdminRuntime = Object.freeze({
    contractVersion: CONTRACT_VERSION,
    React,
    jsxRuntime,
    reactQuery,
    router,
    ui,
    i18n,
    proAccess,
    utils,
    request,
    toQuery,
    toStructuredQuery,
    useDebouncedValue,
    useAdminPageActions,
    EntitySearchPicker,
    ruleBuilder,
    analyticsUtils: analyticsRuntime,
  });
}
