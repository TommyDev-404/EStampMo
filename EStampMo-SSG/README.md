## EXPO SQLITE DB

Note: If using usb debugging with no wifi at all, use:

-- For backend port:
```bash
   adb reverse tcp:3000 tcp:3000 
```

-- For metro port:
```bash
   adb reverse tcp:8081 tcp:8081
```


1. For inspecting sqlite db in expo
```bash
   adb shell run-as com.rustomg.EStampMoSSG ls -lh files/SQLite/
```

2. Remove the db in expo
```
   adb shell run-as com.rustomg.EStampMoSSG rm -f \
      files/SQLite/estampmo.db \
      files/SQLite/estampmo.db-wal \
      files/SQLite/estampmo.db-shm 
```

3. Create a executable EXPO SQLITE viewer
```bash
   nano ~/expo-estampmo-db.sh
```

```bash
   PACKAGE="com.rustomg.EStampMoSSG"

   REMOTE="files/SQLite/estampmo.db"
   REMOTE_WAL="files/SQLite/estampmo.db-wal"
   REMOTE_SHM="files/SQLite/estampmo.db-shm"

   LOCAL="/tmp/estampmo-db"

   adb shell am force-stop "$PACKAGE"

   rm -rf "$LOCAL"
   mkdir -p "$LOCAL"

   echo "Copying Expo SQLite database..."

   adb shell run-as "$PACKAGE" cat "$REMOTE" > "$LOCAL/estampmo.db"

   if adb shell run-as "$PACKAGE" test -f "$REMOTE_WAL"; then
      adb shell run-as "$PACKAGE" cat "$REMOTE_WAL" > "$LOCAL/estampmo.db-wal"
   fi

   if adb shell run-as "$PACKAGE" test -f "$REMOTE_SHM"; then
      adb shell run-as "$PACKAGE" cat "$REMOTE_SHM" > "$LOCAL/estampmo.db-shm"
   fi

   if [ ! -s "$LOCAL/estampmo.db" ]; then
      echo "Failed to copy database."
      exit 1
   fi

   echo "Database copied to $LOCAL/estampmo.db"
   echo "Opening SQLite..."

   cd "$LOCAL"

   sqlite3 estampmo.db
```

-- make it executable
```bash
   chmod +x ~/expo-estampmo-db.sh
```
-- run it
```bash
   ~/expo-estampmo-db.sh
```

## NATIVE SQLITE DB

1. Find db in native 
```bash
   adb shell run-as com.rustomg.EStampMoSSG ls -lh databases/
```

2. Remove db in native
```bash
   adb shell run-as com.rustomg.EStampMoSSG rm -f \
      databases/estampmo.db \
      databases/estampmo.db-journal \
      databases/estampmo.db-wal \
      databases/estampmo.db-shm
```

3. Create a executable Native SQLITE viewer
```bash
   nano ~/native-estampmo-db.sh
```

```bash
   PACKAGE="com.rustomg.EStampMoSSG"

   REMOTE="databases/estampmo.db"
   REMOTE_JOURNAL="databases/estampmo.db-journal"

   LOCAL="/tmp/estampmo-db"

   adb shell am force-stop "$PACKAGE"

   rm -rf "$LOCAL"
   mkdir -p "$LOCAL"

   adb shell run-as "$PACKAGE" cat "$REMOTE" > "$LOCAL/estampmo.db"

   if adb shell run-as "$PACKAGE" test -f "$REMOTE_JOURNAL"; then
      adb shell run-as "$PACKAGE" cat "$REMOTE_JOURNAL" > "$LOCAL/estampmo.db-journal"
   fi

   cd "$LOCAL"

   sqlite3 estampmo.db
```

-- make it executable
```bash
   chmod +x ~/native-estampmo-db.sh
```
-- run it
```bash
   ~/native-estampmo-db.sh
```

## FEATURE HUB DB STORAGE

1. View feature hub storage
```bash
   adb shell run-as com.rustomg.EStampMoSSG ls -l files/face_hub/Pikachu/
```

2. Remove the feature hub data
```bash
   adb shell run-as com.rustomg.EStampMoSSG rm -f files/face_hub/Pikachu/features.db
```
