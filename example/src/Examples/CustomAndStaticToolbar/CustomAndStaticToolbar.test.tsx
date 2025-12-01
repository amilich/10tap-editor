import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { CustomAndStaticToolbar } from './CustomAndStaticToolbar';
import { useEditorBridge, useBridgeState } from '@10play/tentap-editor';

jest.mock('@10play/tentap-editor', () => ({
  useEditorBridge: jest.fn(),
  useBridgeState: jest.fn(),
}));

jest.doMock('react-native-svg', () => {
  const { View } = require('react-native');
  return {
    SvgXml: (props) => <View {...props} />,
  };
});

const mockNavigation = {
  goBack: jest.fn(),
};

describe('CustomAndStaticToolbar', () => {
  it('should render correctly', () => {
    (useEditorBridge as jest.Mock).mockReturnValue({});
    (useBridgeState as jest.Mock).mockReturnValue({});
    const { getByText, getByPlaceholderText } = render(
      <CustomAndStaticToolbar navigation={mockNavigation as any} />
    );
    expect(getByText('To')).toBeTruthy();
    expect(getByPlaceholderText('tentap@10play.dev')).toBeTruthy();
    expect(getByText('From')).toBeTruthy();
    expect(getByPlaceholderText('you@10play.dev')).toBeTruthy();
    expect(getByPlaceholderText('Subject')).toBeTruthy();
  });

  it('should have undo and redo buttons disabled initially', () => {
    (useEditorBridge as jest.Mock).mockReturnValue({});
    (useBridgeState as jest.Mock).mockReturnValue({
      canUndo: false,
      canRedo: false,
    });
    const { getByTestId } = render(
      <CustomAndStaticToolbar navigation={mockNavigation as any} />
    );
    const undoButton = getByTestId('undo-button');
    const redoButton = getByTestId('redo-button');
    expect(undoButton.props.accessibilityState.disabled).toBe(true);
    expect(redoButton.props.accessibilityState.disabled).toBe(true);
  });

  it('should enable undo button after typing', () => {
    (useEditorBridge as jest.Mock).mockReturnValue({});
    const editorState = { canUndo: false, canRedo: false };
    (useBridgeState as jest.Mock).mockReturnValue(editorState);

    const { getByTestId, rerender } = render(
      <CustomAndStaticToolbar navigation={mockNavigation as any} />
    );
    const undoButton = getByTestId('undo-button');
    expect(undoButton.props.accessibilityState.disabled).toBe(true);

    editorState.canUndo = true;
    rerender(<CustomAndStaticToolbar navigation={mockNavigation as any} />);

    expect(undoButton.props.accessibilityState.disabled).toBe(false);
  });

  it('should enable redo button after undoing', () => {
    (useEditorBridge as jest.Mock).mockReturnValue({});
    const editorState = { canUndo: true, canRedo: false };
    (useBridgeState as jest.Mock).mockReturnValue(editorState);

    const { getByTestId, rerender } = render(
      <CustomAndStaticToolbar navigation={mockNavigation as any} />
    );
    const redoButton = getByTestId('redo-button');
    expect(redoButton.props.accessibilityState.disabled).toBe(true);

    editorState.canUndo = false;
    editorState.canRedo = true;
    rerender(<CustomAndStaticToolbar navigation={mockNavigation as any} />);

    expect(redoButton.props.accessibilityState.disabled).toBe(false);
  });

  it('should call onSendClick when send button is pressed', () => {
    const getHTML = jest.fn().mockResolvedValue('<p>test</p>');
    (useEditorBridge as jest.Mock).mockReturnValue({
      getHTML,
    });
    (useBridgeState as jest.Mock).mockReturnValue({});
    const { getByTestId } = render(
      <CustomAndStaticToolbar navigation={mockNavigation as any} />
    );
    const sendButton = getByTestId('send-button');
    fireEvent.press(sendButton);
    expect(getHTML).toHaveBeenCalled();
  });
});
