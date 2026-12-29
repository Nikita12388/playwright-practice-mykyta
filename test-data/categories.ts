// Product categories from the filter list on the home page, grouped the same way as on the site.
// Each value is the exact text of the category checkbox label.

export enum HandTools {
  Hammer = 'Hammer',
  HandSaw = 'Hand Saw',
  Wrench = 'Wrench',
  Screwdriver = 'Screwdriver',
  Pliers = 'Pliers',
  Chisels = 'Chisels',
  Measures = 'Measures',
}

export enum PowerTools {
  Grinder = 'Grinder',
  Sander = 'Sander',
  Saw = 'Saw',
  Drill = 'Drill',
}

export enum Other {
  ToolBelts = 'Tool Belts',
  StorageSolutions = 'Storage Solutions',
  Workbench = 'Workbench',
  SafetyGear = 'Safety Gear',
  Fasteners = 'Fasteners',
}

// Any category from the three groups above.
export type Category = HandTools | PowerTools | Other;
