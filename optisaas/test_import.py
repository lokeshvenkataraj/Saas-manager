#!/usr/bin/env python
import sys
sys.path.insert(0, 'c:\\Users\\admin\\OneDrive\\Desktop\\saas\\optisaas')

try:
    from app import app
    print("✓ Import successful")
    print("App name:", app.name)
except Exception as e:
    print("✗ Import failed:")
    print(type(e).__name__ + ":", str(e))
    import traceback
    traceback.print_exc()
