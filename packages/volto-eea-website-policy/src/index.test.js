import applyConfig from './index';

describe('applyConfig menuItemsLayouts', () => {
  it('configures the /en/network mega menu layout instead of /en/countries', () => {
    const config = {
      addonRoutes: [],
      settings: {
        serverConfig: {},
        eea: {},
        apiExpanders: [],
      },
      blocks: {
        blocksConfig: {},
        groupBlocksOrder: [],
      },
      widgets: {
        views: {
          id: {},
        },
      },
      registerComponent: vi.fn(),
    };

    const result = applyConfig(config);

    expect(result.settings.menuItemsLayouts['/en/network']).toEqual({
      menuItemColumns: ['eight wide column', 'four wide column'],
      menuItemChildrenListColumns: [5, 2],
      appendExtraMenuItemsToLastColumn: true,
      hideChildrenFromNavigation: false,
    });
    expect(result.settings.menuItemsLayouts['/en/countries']).toBeUndefined();
  });
});
