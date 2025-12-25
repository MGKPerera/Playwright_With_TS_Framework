/**
 * Common Utility Methods
 * -----------------------
 * Any reusable helper methods go here.
 */

/**
 * Common Utility Methods
 * -----------------------
 * Any reusable helper methods go here.
 */
import type { Page } from '@playwright/test';

export class CommonUtils {

  // Custom Wait
  static async wait(seconds: number) {
    await new Promise(res => setTimeout(res, seconds * 1000));
  }

}
