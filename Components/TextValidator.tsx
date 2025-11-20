import * as React from 'react';
import { Field, Input } from '@fluentui/react-components';

export interface ITextValidatorProps {
  textValue: string;
  regularExpression: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  readOnly?: boolean;
}

interface ITextValidatorState {
  value: string;
  isValid: boolean;
  errorMessage: string;
}

export class TextValidatorControl extends React.Component<ITextValidatorProps, ITextValidatorState> {
  constructor(props: ITextValidatorProps) {
    super(props);
    this.state = {
      value: props.textValue,
      isValid: true,
      errorMessage: ''
    };
  }

  componentDidUpdate(prevProps: ITextValidatorProps): void {
    if (prevProps.textValue !== this.props.textValue && this.props.textValue !== this.state.value) {
      this.setState({ value: this.props.textValue }, () => {
        this.validateInput(this.props.textValue);
      });
    }
  }

  private validateInput = (value: string): void => {
    if (!this.props.regularExpression) {
      this.setState({ isValid: true, errorMessage: '' });
      return;
    }

    try {
      const regex = new RegExp(this.props.regularExpression);
      const isValid = regex.test(value);
      this.setState({
        isValid: isValid,
        errorMessage: isValid ? '' : 'Input does not match the required pattern'
      });
    } catch (error) {
      this.setState({
        isValid: false,
        errorMessage: 'Invalid regular expression pattern'
      });
    }
  };

  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const newValue = event.target.value;
    this.setState({ value: newValue });
    this.validateInput(newValue);
    this.props.onChange(newValue);
  };

  public render(): React.ReactNode {
    return (
      <Field
        validationState={this.state.isValid ? 'none' : 'error'}
        validationMessage={this.state.errorMessage}
      >
        <Input
          value={this.state.value}
          onChange={this.handleChange}
          disabled={this.props.disabled}
          readOnly={this.props.readOnly}
        />
      </Field>
    );
  }
}
