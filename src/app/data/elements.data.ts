import dropdownImg from '../../../src/assets/dashboard/dropdown-min.png';
import calendarImg from '../../../src/assets/dashboard/calendar.png';
import checkboxImg from '../../../src/assets/dashboard/Checkbox.png';
import cityDropdownImg from '../../../src/assets/dashboard/dropdown-min.png';
import inputTextImg from '../../../src/assets/dashboard/input-checkbox.png';
import phoneInputImg from '../../../src/assets/dashboard/phone-input.png';
import radioImg from '../../../src/assets/dashboard/radio-min.png';
import inputSelectImg from '../../../src/assets/dashboard/dropdown-min.png';
import textareaImg from '../../../src/assets/dashboard/card-min.png';
import toggleImg from '../../../src/assets/dashboard/toggle-min.png';

export const elementsData = [
  {
    id: 'autocomplete',
    title: 'AutoComplete',
    description:
      'Text input that suggests options as the user types, helping them find items.',
    imageSrc: dropdownImg,
    route: 'play/?path=/docs/elements-autocomplete--docs',
    imageAlt: 'AutoComplete',
  },
  {
    id: 'inputcalendar',
    title: 'Input Calendar',
    description:
      'An input field with an integrated calendar picker to select dates with ease.',
    imageSrc: calendarImg,
    route: 'play/?path=/docs/elements-input-calendar--docs',
    imageAlt: 'Input Calendar',
  },
  {
    id: 'checkbox',
    title: 'Checkbox',
    description:
      'Small input element allowing users to select one or multiple options from a set.',
    imageSrc: checkboxImg,
    route: 'play/?path=/docs/elements-checkbox--docs',
    imageAlt: 'Checkbox',
  },
  {
    id: 'cityautocomplete',
    title: 'City AutoComplete',
    description:
      'An input field that suggests HFN cities as the user types, helping them to find location.',
    imageSrc: cityDropdownImg,
    route: 'play/?path=/docs/elements-city-autocomplete--docs',
    imageAlt: 'City AutoComplete',
  },
  {
    id: 'inputtext',
    title: 'Input Text',
    description:
      'A basic text field that allows users to enter and edit single-line textual information.',
    imageSrc: inputTextImg,
    route: 'play/?path=/docs/elements-input-text--docs',
    imageAlt: 'Input Text',
  },
  {
    id: 'phoneinput',
    title: 'Phone Input',
    description:
      'Input field designed for phone numbers, with country code selection and formatting.',
    imageSrc: phoneInputImg,
    route: 'play/?path=/docs/elements-phone-input--docs',
    imageAlt: 'Phone Input',
  },
  {
    id: 'radiogroup',
    title: 'Radio Group',
    description:
      'Set of options where users can select only one choice from the group.',
    imageSrc: radioImg,
    route: 'play/?path=/docs/elements-radio-group--docs',
    imageAlt: 'Radio Group',
  },
  {
    id: 'inputselect',
    title: 'Input Select',
    description:
      'Dropdown control to choose a single option from a predefined list.',
    imageSrc: inputSelectImg,
    route: 'play/?path=/docs/elements-input-select--docs',
    imageAlt: 'Input Select',
  },
  {
    id: 'textarea',
    title: 'Textarea',
    description:
      'Multi-line input field that allows users to enter longer blocks of text.',
    imageSrc: textareaImg,
    route: 'play/?path=/docs/elements-textarea--docs',
    imageAlt: 'Textarea',
  },
  {
    id: 'toggle',
    title: 'Toggle',
    description:
      'A switch control for enabling or disabling a setting with a single click.',
    imageSrc: toggleImg,
    route: 'play/?path=/docs/elements-toggle--docs',
    imageAlt: 'Toggle',
  },
];
