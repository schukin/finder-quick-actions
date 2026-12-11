// Ask for a meeting name and date/time in one dialog.
// Usage: osascript -l JavaScript meeting_dialog.js <default title> <default epoch seconds> [file for icon]
// Prints {"title": ..., "epoch": ...} as JSON, or nothing if cancelled.
ObjC.import('Cocoa');

function label(text, y) {
  const l = $.NSTextField.labelWithString(text);
  l.frame = $.NSMakeRect(0, y, 340, 17);
  return l;
}

function run(argv) {
  const title = argv[0] || '';
  const epoch = Number(argv[1]) || Date.now() / 1000;

  const app = $.NSApplication.sharedApplication;
  app.setActivationPolicy($.NSApplicationActivationPolicyAccessory);

  const alert = $.NSAlert.alloc.init;
  alert.messageText = 'Upload to Fireflies';
  alert.informativeText = 'Fireflies will transcribe this recording as the meeting below.';
  if (argv[2]) alert.icon = $.NSWorkspace.sharedWorkspace.iconForFile(argv[2]);
  alert.addButtonWithTitle('Upload');
  alert.addButtonWithTitle('Cancel');

  const view = $.NSView.alloc.initWithFrame($.NSMakeRect(0, 0, 340, 104));
  const field = $.NSTextField.alloc.initWithFrame($.NSMakeRect(0, 58, 340, 24));
  field.stringValue = title;
  const picker = $.NSDatePicker.alloc.initWithFrame($.NSMakeRect(0, 0, 340, 28));
  picker.datePickerStyle = $.NSDatePickerStyleTextFieldAndStepper;
  picker.datePickerElements = $.NSDatePickerElementFlagYearMonthDay | $.NSDatePickerElementFlagHourMinute;
  picker.dateValue = $.NSDate.dateWithTimeIntervalSince1970(epoch);
  picker.maxDate = $.NSDate.date; // Fireflies rejects future meeting dates
  picker.sizeToFit;

  view.addSubview(label('Meeting name', 86));
  view.addSubview(field);
  view.addSubview(label('Date and time', 34));
  view.addSubview(picker);
  alert.accessoryView = view;
  alert.window.initialFirstResponder = field;

  app.activateIgnoringOtherApps(true);
  if (alert.runModal != $.NSAlertFirstButtonReturn) return '';

  return JSON.stringify({
    title: field.stringValue.js.trim(),
    epoch: picker.dateValue.timeIntervalSince1970,
  });
}
