/*
 * Het binnenwerk van de Nothing Phone (2): een inschatting. Er is geen reparatiehandleiding, en er zijn geen bruikbare foto's van binnen.
 * Hij is bijna even groot als de (1), met dezelfde plek voor camera's, scherm en poort, dus dat binnenwerk staat model. De camera's
 * zitten op hun echte plek, en op de batterij staat wat er zeker over bekend is.
 */
import { first } from './inside-nothing1.js';
import { fit } from './inside-s26-kit.js';

const NT02 = { made: '2023/00/00 A065', print: [['NOTHING', 6.8], ['MODEL: NT02', 9.8], ['RECHARGEABLE LI-ION BATTERY', 25.6], ['TYPICAL CAPACITY: 4700mAh', 22.6], ['MADE IN CHINA', 11.6]] };
export const nothing2 = fit(first(NT02), [[13.5, 14.6], [70, 70.6]], [[13.4, 14.7], [47.5, 50.5], [152, 154.9]]);
