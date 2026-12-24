---
title: System requirements
category: Installation
summary: What a computer needs to run Dmon from the ISO.
order: 2
verified: 2026-12-24
---
| | Minimum | Recommended |
| --- | --- | --- |
| Processor | x86_64 | 4 cores or more |
| Memory | 4 GiB | 8 GiB or more |
| Storage | 20 GiB (Minimal), 30 GiB (Standard) | 64 GiB SSD |
| Firmware | UEFI | UEFI, Secure Boot off |
| Graphics | Any card with a kernel display driver | Intel or AMD |

The installer checks the size of the disk before it writes anything.

## Graphics

- **Intel and AMD** use the open Mesa drivers.
- **NVIDIA** gets no proprietary driver automatically. The installer offers `nvidia-open` for GTX 16 series and newer. SwayFX does not officially support NVIDIA.
- **Virtual machines** use Mesa.

If the desktop does not start, choose **Safe graphics mode** in the boot menu.

## Secure Boot

Not supported. Turn it off in your firmware settings to start the ISO. If Windows uses BitLocker, find your recovery key first: Windows may ask for it once.

## Not tested yet

Installing on physical hardware has not been tested. So far, every test install ran in a virtual machine.
