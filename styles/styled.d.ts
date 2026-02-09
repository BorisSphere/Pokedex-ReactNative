import "styled-components/native";

declare module "styled-components/native" {
  export interface DefaultTheme {
    colors: {
      primary: string;
      secondary: string;
      background: string;
      text: string;

      button: {
        background: string;
        text: string;
      };

      fonts: {
        large: string;
        medium: string;
        small: string;
      };
    };
  }
}
