import 'package:flutter/material.dart';
import 'package:svgaplayer_flutter/svgaplayer_flutter.dart';

class SvgaWidget extends StatefulWidget {
  const SvgaWidget({
    required this.assetPath,
    super.key,
    this.width,
    this.height,
    this.loops = 0,
    this.fit = BoxFit.contain,
    this.onFinished,
  });

  final String assetPath;
  final double? width;
  final double? height;
  final int loops;
  final BoxFit fit;
  final VoidCallback? onFinished;

  @override
  State<SvgaWidget> createState() => _SvgaWidgetState();
}

class _SvgaWidgetState extends State<SvgaWidget>
    with SingleTickerProviderStateMixin {
  SVGAAnimationController? _controller;
  bool _loaded = false;

  @override
  void initState() {
    super.initState();
    _controller = SVGAAnimationController(vsync: this);
    _load();
  }

  Future<void> _load() async {
    final videoItem = await SVGAParser.shared.decodeFromAssets(widget.assetPath);
    if (!mounted) return;
    _controller!.videoItem = videoItem;
    _controller!.repeat(
      min: 0,
      max: videoItem.frames.toDouble(),
      period: Duration(
        milliseconds: (videoItem.frames * 1000 ~/ (videoItem.FPS > 0 ? videoItem.FPS : 20)),
      ),
    );
    setState(() => _loaded = true);
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (!_loaded || _controller == null) {
      return SizedBox(width: widget.width, height: widget.height);
    }
    return SizedBox(
      width: widget.width,
      height: widget.height,
      child: SVGAImage(_controller!, fit: widget.fit),
    );
  }
}

/// Overlay version — plays once then disappears (for room entry)
class SvgaOverlay extends StatefulWidget {
  const SvgaOverlay({
    required this.assetPath,
    required this.onDone,
    super.key,
  });

  final String assetPath;
  final VoidCallback onDone;

  @override
  State<SvgaOverlay> createState() => _SvgaOverlayState();
}

class _SvgaOverlayState extends State<SvgaOverlay>
    with SingleTickerProviderStateMixin {
  SVGAAnimationController? _ctrl;

  @override
  void initState() {
    super.initState();
    _ctrl = SVGAAnimationController(vsync: this);
    _play();
  }

  Future<void> _play() async {
    final item = await SVGAParser.shared.decodeFromAssets(widget.assetPath);
    if (!mounted) return;
    _ctrl!.videoItem = item;
    final duration = Duration(
      milliseconds: (item.frames * 1000 ~/ (item.FPS > 0 ? item.FPS : 20)),
    );
    _ctrl!.repeat(min: 0, max: item.frames.toDouble(), period: duration);
    await Future.delayed(duration * 2);
    if (mounted) widget.onDone();
  }

  @override
  void dispose() {
    _ctrl?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (_ctrl == null) return const SizedBox.shrink();
    return Positioned.fill(
      child: IgnorePointer(
        child: SVGAImage(_ctrl!, fit: BoxFit.cover),
      ),
    );
  }
}
