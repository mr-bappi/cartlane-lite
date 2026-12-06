import { __ } from '../../lib/i18n.js';
import { STEP_TYPE_LABELS, STEP_TYPE_TONES } from './config.js';

export function getGraph(funnel) {
  const settings =
    funnel?.settings && typeof funnel.settings === 'object'
      ? funnel.settings
      : {};
  const graph =
    settings.graph && typeof settings.graph === 'object' ? settings.graph : {};

  return {
    nodes: Array.isArray(graph.nodes) ? graph.nodes : [],
    edges: Array.isArray(graph.edges) ? graph.edges : [],
  };
}

export function getGraphStats(funnel) {
  const graph = getGraph(funnel);

  return {
    nodes: graph.nodes.length,
    edges: graph.edges.length,
  };
}

export function isBlankDraftFunnel(funnel) {
  const status = funnel?.status || 'draft';

  if (status === 'active') {
    return false;
  }

  const graph = getGraph(funnel);

  return graph.nodes.length === 0 && graph.edges.length === 0;
}

export function getStepSummary(nodes) {
  if (!nodes.length) {
    return __('No steps configured', 'cartlane');
  }

  return nodes
    .map((node) => getNodeLabel(node))
    .join(' -> ');
}

export function getPreviewSteps(nodes) {
  if (!nodes.length) {
    return [];
  }

  return nodes.slice(0, 4).map((node, index) => {
    const rawType = normalizeStepType(node?.data?.stepType);

    const rawPageId = node?.data?.pageId ?? node?.data?.page_id ?? 0;
    const pageId = Math.max(0, Number(rawPageId || 0));

    return {
      key: node?.id || `step-${index}`,
      label: getNodeLabel(node),
      type: STEP_TYPE_LABELS[rawType] || __('Journey step', 'cartlane'),
      tone: STEP_TYPE_TONES[rawType] || 'default',
      pageId: Number.isFinite(pageId) ? pageId : 0,
    };
  });
}

export function getRemainingStepCount(nodes) {
  return Math.max(0, nodes.length - 4);
}

export function getFunnelStats(items) {
  return items.reduce(
    (stats, funnel) => {
      const status = normalizeStatus(funnel?.status);
      const graph = getGraph(funnel);

      stats.total += 1;
      stats[status] += 1;
      stats.steps += graph.nodes.length;
      stats.paths += graph.edges.length;

      if (graph.nodes.length > 0) {
        stats.configured += 1;
      }

      return stats;
    },
    {
      total: 0,
      active: 0,
      draft: 0,
      archived: 0,
      configured: 0,
      steps: 0,
      paths: 0,
    },
  );
}

export function getFunnelFilterCounts(items) {
  return items.reduce(
    (counts, funnel) => {
      counts.all += 1;
      counts[normalizeStatus(funnel?.status)] += 1;
      return counts;
    },
    { all: 0, active: 0, draft: 0, archived: 0 },
  );
}

export function filterFunnels(items, { search = '', status = 'all' } = {}) {
  const normalizedSearch = String(search).trim().toLocaleLowerCase();

  return items.filter((funnel) => {
    const normalizedStatus = normalizeStatus(funnel?.status);
    const matchesStatus = status === 'all' || normalizedStatus === status;

    if (!matchesStatus) {
      return false;
    }

    if (!normalizedSearch) {
      return true;
    }

    const title = String(funnel?.title || '').toLocaleLowerCase();
    const id = String(funnel?.id || '');

    return title.includes(normalizedSearch) || id.includes(normalizedSearch);
  });
}

export function formatFunnelDate(value) {
  const parsed = parseDatabaseDate(value);

  if (!parsed) {
    return __('Not recorded', 'cartlane');
  }

  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

function getNodeLabel(node) {
  return (
    node?.data?.label ||
    STEP_TYPE_LABELS[normalizeStepType(node?.data?.stepType)] ||
    __('Journey step', 'cartlane')
  );
}

function normalizeStepType(value) {
  return String(value || '').trim().toLocaleLowerCase().replace(/[_-]+/g, '');
}

function normalizeStatus(value) {
  if (value === 'active' || value === 'archived') {
    return value;
  }

  return 'draft';
}

function parseDatabaseDate(value) {
  if (!value) {
    return null;
  }

  const normalized = String(value).includes('T')
    ? String(value)
    : String(value).replace(' ', 'T');
  const parsed = new Date(normalized);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
