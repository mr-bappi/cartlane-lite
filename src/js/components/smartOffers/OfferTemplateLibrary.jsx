import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Layers3, PackagePlus, Route } from 'lucide-react';
import { Badge, Button } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';
import { SMART_OFFER_TEMPLATES } from './templates.js';
import { SMART_OFFER_RECIPES } from './recipes.js';

function TemplateMenuItem({ template, onUseTemplate }) {
  return (
    <button
      type="button"
      className="cartlane-recommendations-quickstart-menu__item"
      onClick={() => onUseTemplate(template)}
    >
      <span className="cartlane-recommendations-quickstart-menu__icon" aria-hidden="true">
        <PackagePlus />
      </span>
      <span className="cartlane-recommendations-quickstart-menu__copy">
        <strong>{template.title}</strong>
        <span>{template.stage} · {template.strategy}</span>
      </span>
      <ArrowRight aria-hidden="true" />
    </button>
  );
}

function RecipeMenuItem({ recipe, onUseRecipe }) {
  return (
    <button
      type="button"
      className="cartlane-recommendations-quickstart-menu__item is-recipe"
      onClick={() => onUseRecipe(recipe)}
    >
      <span className="cartlane-recommendations-quickstart-menu__icon" aria-hidden="true">
        <Route />
      </span>
      <span className="cartlane-recommendations-quickstart-menu__copy">
        <strong>{recipe.title}</strong>
        <span>
          {sprintf(
            /* translators: 1: number of campaign steps, 2: recipe goal badge. */
            __('%1$d drafts · %2$s', 'cartlane'),
            recipe.steps.length,
            recipe.badge
          )}
        </span>
      </span>
      <ArrowRight aria-hidden="true" />
    </button>
  );
}

function QuickStartMenu({ type, open, onUseTemplate, onUseRecipe }) {
  if (!open) return null;

  const isRecipes = type === 'recipes';
  const items = isRecipes ? SMART_OFFER_RECIPES : SMART_OFFER_TEMPLATES;

  return (
    <div className="cartlane-recommendations-quickstart-menu__panel" role="menu" aria-label={isRecipes ? __('Campaign recipes', 'cartlane') : __('Template presets', 'cartlane')}>
      <div className="cartlane-recommendations-quickstart-menu__header">
        <span>{isRecipes ? __('Start from recipe', 'cartlane') : __('Start from template', 'cartlane')}</span>
        <small>{__('Draft only', 'cartlane')}</small>
      </div>
      <div className="cartlane-recommendations-quickstart-menu__list">
        {items.map((item) => isRecipes ? (
          <RecipeMenuItem
            key={item.id}
            recipe={item}
            onUseRecipe={onUseRecipe}
          />
        ) : (
          <TemplateMenuItem
            key={item.id}
            template={item}
            onUseTemplate={onUseTemplate}
          />
        ))}
      </div>
    </div>
  );
}

export function OfferTemplateLibrary({ locked = false, onUseTemplate, onUseRecipe }) {
  const [openMenu, setOpenMenu] = useState('');
  const rootRef = useRef(null);

  useEffect(() => {
    if (!openMenu) return undefined;

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpenMenu('');
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [openMenu]);

  const handleUseTemplate = (template) => {
    onUseTemplate(template);
    setOpenMenu('');
  };

  const handleUseRecipe = (recipe) => {
    onUseRecipe(recipe);
    setOpenMenu('');
  };

  const toggleMenu = (menu) => {
    setOpenMenu((current) => (current === menu ? '' : menu));
  };

  return (
    <section ref={rootRef} className="cartlane-recommendations-template-launcher" aria-label={__('Smart Offers quick starts', 'cartlane')}>
      <div className="cartlane-recommendations-template-launcher__copy">
        <span className="cartlane-recommendations-template-launcher__icon" aria-hidden="true">
          <Layers3 />
        </span>
        <div>
          <h2 className="cartlane-type-heading-sm">{__('Quick starts', 'cartlane')}</h2>
          <p className="cartlane-type-meta-xs">{__('Optional draft presets. Real products and targeting are still required.', 'cartlane')}</p>
        </div>
      </div>

      <div className="cartlane-recommendations-template-launcher__actions">
        <Badge variant="neutral">{__('Draft only', 'cartlane')}</Badge>
        <div className="cartlane-recommendations-quickstart-menu">
          <Button
            type="button"
            variant="secondary"
            onClick={() => !locked && toggleMenu('templates')}
            disabled={locked}
            title={locked ? __('Templates unlock with CartLane Pro.', 'cartlane') : undefined}
            aria-expanded={openMenu === 'templates'}
          >
            {__('Templates', 'cartlane')}
          </Button>
          <QuickStartMenu
            type="templates"
            open={openMenu === 'templates'}
            onUseTemplate={handleUseTemplate}
            onUseRecipe={handleUseRecipe}
          />
        </div>
        <div className="cartlane-recommendations-quickstart-menu">
          <Button
            type="button"
            variant="secondary"
            onClick={() => !locked && toggleMenu('recipes')}
            disabled={locked}
            title={locked ? __('Recipes unlock with CartLane Pro.', 'cartlane') : undefined}
            aria-expanded={openMenu === 'recipes'}
          >
            {__('Recipes', 'cartlane')}
          </Button>
          <QuickStartMenu
            type="recipes"
            open={openMenu === 'recipes'}
            onUseTemplate={handleUseTemplate}
            onUseRecipe={handleUseRecipe}
          />
        </div>
      </div>
    </section>
  );
}
